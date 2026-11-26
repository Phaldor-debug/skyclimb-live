import * as THREE from 'three';

export const curveUniforms = {
  uCurveOrigin: { value: new THREE.Vector3(0, 0, 0) },
  uCurveAmount: { value: 0.00055 },
  uCurveBend: { value: 0.00012 },
  uFarCurveScale: { value: 0.3 },
};

export const CURVE_UNIFORM_DECL = /* glsl */ `
uniform vec3 uCurveOrigin;
uniform float uCurveAmount;
uniform float uCurveBend;
uniform float uFarCurveScale;
`;

export const CURVE_APPLY_GLSL = /* glsl */ `
vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_INSTANCING
  mvPosition = instanceMatrix * mvPosition;
#endif
vec4 curveWorld = modelMatrix * mvPosition;
float curveD = min(0.0, curveWorld.z - uCurveOrigin.z);
float curveK = mix(1.0, uFarCurveScale, smoothstep(22.0, 70.0, abs(curveWorld.x)));
curveWorld.y -= uCurveAmount * curveK * curveD * curveD;
curveWorld.x += uCurveBend * curveD * curveD;
mvPosition = viewMatrix * curveWorld;
gl_Position = projectionMatrix * mvPosition;
`;

export function bindCurveUniforms(shader) {
  shader.uniforms.uCurveOrigin = curveUniforms.uCurveOrigin;
  shader.uniforms.uCurveAmount = curveUniforms.uCurveAmount;
  shader.uniforms.uCurveBend = curveUniforms.uCurveBend;
  shader.uniforms.uFarCurveScale = curveUniforms.uFarCurveScale;
}

export function curvifyMaterial(material, cacheKey = 'curved_v7', prePatch = null) {
  material.customProgramCacheKey = () => cacheKey;
  material.onBeforeCompile = (shader, renderer) => {
    bindCurveUniforms(shader);
    if (typeof prePatch === 'function') {
      prePatch(shader, renderer);
    }
    let vs = CURVE_UNIFORM_DECL + shader.vertexShader.replace('#include <project_vertex>', CURVE_APPLY_GLSL);
    vs = vs.replace(
      '#include <worldpos_vertex>',
      `#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
        vec4 worldPosition = curveWorld;
      #endif`
    );
    shader.vertexShader = vs;
  };
  return material;
}

export function makeCurvedDepthMaterial(prePatch = null, cacheKey = 'curved_depth_v7') {
  const depthMat = new THREE.MeshDepthMaterial({
    depthPacking: THREE.RGBADepthPacking,
  });
  return curvifyMaterial(depthMat, cacheKey, prePatch);
}
