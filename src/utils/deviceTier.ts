export interface RenderProfile {
  isSoftwareGl: boolean;
  isLowEndMobile: boolean;
  prefersReducedMotion: boolean;
  particleCount: number;
  maxPixelRatio: number;
  antialias: boolean;
}

export function detectSoftwareWebGL(): boolean {
  if (typeof document === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export function getRenderProfile(): RenderProfile {
  const isSoftwareGl = detectSoftwareWebGL();
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const isNarrow =
    typeof window !== 'undefined' && window.innerWidth < 768;
  const lowCores =
    typeof navigator !== 'undefined' &&
    typeof navigator.hardwareConcurrency === 'number' &&
    navigator.hardwareConcurrency <= 4;

  const isLowEndMobile = isNarrow && lowCores;

  return {
    isSoftwareGl,
    isLowEndMobile,
    prefersReducedMotion,
    particleCount: isLowEndMobile ? 80 : isNarrow ? 120 : 220,
    maxPixelRatio: isSoftwareGl
      ? 1
      : isLowEndMobile
        ? 1.25
        : Math.min(typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1, 2),
    antialias: !isSoftwareGl && !isLowEndMobile,
  };
}
