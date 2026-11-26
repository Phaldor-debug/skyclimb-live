import * as THREE from 'three';

export const curveUniforms = {
  uCurveOrigin: { value: new THREE.Vector3(0, 0, 0) },
  uCurveAmount: { value: 0.00085 },
  uCurveBend: { value: 0.00022 },
};

const VERTEX_HEAD = /* glsl */ `
uniform vec3 uCurveOrigin;
uniform float uCurveAmount;
uniform float uCurveBend;
`;

const PROJECT_REPLACEMENT = /* glsl */ `
vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_INSTANCING
  mvPosition = instanceMatrix * mvPosition;
#endif
vec4 curveWorld = modelMatrix * mvPosition;
float curveD = min(0.0, curveWorld.z - uCurveOrigin.z);
curveWorld.y -= uCurveAmount * curveD * curveD;
curveWorld.x += uCurveBend * curveD * curveD;
mvPosition = viewMatrix * curveWorld;
gl_Position = projectionMatrix * mvPosition;
`;

export function curvifyMaterial(material, cacheKey = 'curved_v1') {
  material.customProgramCacheKey = () => cacheKey;
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uCurveOrigin = curveUniforms.uCurveOrigin;
    shader.uniforms.uCurveAmount = curveUniforms.uCurveAmount;
    shader.uniforms.uCurveBend = curveUniforms.uCurveBend;
    let vs = VERTEX_HEAD + shader.vertexShader.replace(
      '#include <project_vertex>',
      PROJECT_REPLACEMENT
    );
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

export function makeCurvedDepthMaterial() {
  const depthMat = new THREE.MeshDepthMaterial({
    depthPacking: THREE.RGBADepthPacking,
  });
  return curvifyMaterial(depthMat, 'curved_depth_v1');
}
