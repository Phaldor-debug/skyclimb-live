from __future__ import annotations

import re
import unicodedata


DEFAULT_BLOCKED_TERMS = (
    # Turkish profanity / hate / scam roots
    "amk",
    "aq",
    "amq",
    "mk",
    "orospu",
    "piç",
    "pic",
    "yarrak",
    "sik",
    "siktir",
    "göt",
    "got",
    "yavşak",
    "yavsak",
    "kahpe",
    "oç",
    "oc",
    "ibne",
    "puşt",
    "pust",
    "pezevenk",
    # English profanity / hate
    "fuck",
    "shit",
    "bitch",
    "asshole",
    "nigger",
    "nigga",
    "faggot",
    "cunt",
    "whore",
    "slut",
)

POLICY_GAMBLING_WORDS = (
    "çekiliş",
    "cekilis",
    "ödül",
    "odul",
    "para kazan",
    "nakit",
    "giveaway",
    "lottery",
    "raffle",
    "cash prize",
    "jackpot",
    "rulet",
    "kumar",
)

URL_RE = re.compile(
    r"(https?://\S+|www\.\S+|t\.me/\S+|wa\.me/\S+|\b[a-z0-9-]{2,}\.(com|net|org|xyz|io|gg|me)\b)",
    flags=re.IGNORECASE,
)

ZERO_WIDTH_RE = re.compile(r"[\u200b-\u200f\u202a-\u202e\u2060\ufeff]")
PUNCT_SEP_RE = re.compile(r"[\s._\-*+/\\|,;:!?'\"`~]+")

LEET_TRANS = str.maketrans({
    "0": "o",
    "1": "i",
    "3": "e",
    "4": "a",
    "5": "s",
    "7": "t",
    "@": "a",
    "$": "s",
    "İ": "i",
    "I": "i",
    "ı": "i",
    "ğ": "g",
    "Ğ": "g",
    "ş": "s",
    "Ş": "s",
    "ç": "c",
    "Ç": "c",
    "ö": "o",
    "Ö": "o",
    "ü": "u",
    "Ü": "u",
})


def normalize_for_filter(text: str) -> str:
    """Normalizes Turkish/English leetspeak, diacritics, zero-width chars, and repeated letters."""
    if not text:
        return ""
    clean = unicodedata.normalize("NFKC", text)
    clean = ZERO_WIDTH_RE.sub("", clean)
    clean = "".join(ch for ch in clean if unicodedata.category(ch) != "Mn")
    clean = clean.translate(LEET_TRANS).lower()
    # Collapse separators used to evade filters (e.g. "a.m.k" -> "a m k")
    clean = PUNCT_SEP_RE.sub(" ", clean).strip()
    # Compress 3+ repeated characters (e.g. "siiik" -> "sik")
    clean = re.sub(r"(.)\1{2,}", r"\1", clean)
    return clean


def _matches_normalized_word(w_norm: str, w_nospace: str, term_norm: str) -> bool:
    if not w_norm or not term_norm:
        return False
    term_compact = term_norm.replace(" ", "")
    if len(term_compact) <= 3:
        # Exact token match or punctuation-separated single token like "a.m.k" -> "amk"
        if w_nospace == term_compact:
            return True
        return bool(re.search(rf"(?:^|\s){re.escape(term_compact)}(?:\s|$)", w_norm))
    return term_compact in w_nospace


def _has_spaced_evasion(text_without_masks: str, norm_terms: list[str]) -> bool:
    """Detects evasions split across spaces (e.g. 'a m k', 's 1 k', 'f u c k')."""
    norm = normalize_for_filter(text_without_masks)
    if not norm:
        return False
    tokens = norm.split()
    # Join consecutive single-character tokens (e.g. ["t", "a", "m", "k"] -> "tamk")
    joined_runs: list[str] = []
    run: list[str] = []
    for tok in tokens:
        if len(tok) == 1:
            run.append(tok)
        else:
            if len(run) >= 2:
                joined_runs.append("".join(run))
            run.clear()
    if len(run) >= 2:
        joined_runs.append("".join(run))

    for j in joined_runs:
        for t in norm_terms:
            tc = t.replace(" ", "")
            if not tc:
                continue
            if len(tc) <= 3:
                if tc == j or (len(j) >= len(tc) and tc in j):
                    return True
            elif tc in j:
                return True
    return False


def sanitize_display_text(
    text: str,
    blocked_words: list[str],
    default_filter: bool = True,
) -> str:
    """Masks scam URLs, custom blocked words, and normalized TR/EN profanity safely."""
    if not text:
        return ""

    out = ZERO_WIDTH_RE.sub("", text)
    out = URL_RE.sub("***", out)

    custom_terms = [w.strip() for w in (blocked_words or []) if w and w.strip()]
    if custom_terms:
        escaped = [re.escape(w) for w in custom_terms]
        out = re.sub("|".join(escaped), "***", out, flags=re.IGNORECASE)

    norm_terms: list[str] = []
    if default_filter:
        norm_terms.extend(DEFAULT_BLOCKED_TERMS)
    for w in custom_terms:
        nw = normalize_for_filter(w)
        if nw:
            norm_terms.append(nw)

    if not norm_terms:
        return out

    words = out.split()
    masked_words: list[str] = []
    for word in words:
        if word == "***":
            masked_words.append(word)
            continue
        w_norm = normalize_for_filter(word)
        w_nospace = w_norm.replace(" ", "")
        hit = any(_matches_normalized_word(w_norm, w_nospace, t) for t in norm_terms)
        masked_words.append("***" if hit else word)
    result = " ".join(masked_words)

    # Check multi-word spaced evasions without letting earlier "***" masks hide later profanity
    unmasked_parts = [p for p in result.split("***") if p.strip()]
    if any(_has_spaced_evasion(part, norm_terms) for part in unmasked_parts):
        # Mask individual single-char evasion runs while keeping clean parts
        cleaned_tokens: list[str] = []
        for tok in result.split():
            if tok != "***" and len(normalize_for_filter(tok)) == 1:
                cleaned_tokens.append("***")
            else:
                cleaned_tokens.append(tok)
        collapsed = re.sub(r"(?:\*\*\*\s*){2,}", "*** ", " ".join(cleaned_tokens)).strip()
        return collapsed or "***"
    return result


def lint_policy_text(text: str) -> list[str]:
    """Returns any TikTok anti-gambling/lottery trigger words found in CTA or titles."""
    if not text:
        return []
    norm = normalize_for_filter(text)
    compact = norm.replace(" ", "")
    found: list[str] = []
    for kw in POLICY_GAMBLING_WORDS:
        kw_norm = normalize_for_filter(kw)
        if kw_norm in norm or kw_norm.replace(" ", "") in compact:
            found.append(kw)
    return found
