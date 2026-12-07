import{Cp as e,Dg as t,Fr as n,Hu as r,Og as i,On as a,P as o,Rn as s,S as c,Sg as l,Wc as u,cg as d,jt as f,kg as p,ph as m,qc as ee,ru as te,tl as ne,yu as re,zg as ie}from"./animatedAssets-BZBFtNna.js";import{E as ae,Gt as h,Kr as oe,Rt as g,Yt as _,fi as se,jt as ce,nr as le,to as ue,va as de,x as v}from"./teact-DOeSUAjb.js";import{_ as fe,ct as pe,gt as me,x as he,y}from"./colors-3CLLRd1t.js";import{i as ge}from"./useBackgroundMode-BiEvSSBD.js";import{I as _e}from"./AnimatedIcon-Tf5zIUms.js";import{l as b,u as ve}from"./gpuCanvas-CKsDZwR8.js";import{t as ye}from"./systemFilesDialog-DI15prwo.js";import{r as be}from"./captureEscKeyListener-DKT5Gzwv.js";import{B as xe,C as Se,D as Ce,I as we,L as Te,R as Ee,_ as De,a as x,c as Oe,g as ke,h as Ae,k as je,o as Me,t as Ne,v as Pe,w as Fe,z as Ie}from"./imageResize-CXEC4rw5.js";var Le=19,Re=9223372036854775807n,ze=3,S,C,w=``,T,E=!1;Be();function Be(){let e=new URL(window.location.href),t=e.hash.slice(1),n=t.indexOf(`?`),r=t.includes(`=`)||t.startsWith(`tgWebAuth`)||t.includes(`&`),i=n>=0?t.slice(0,n):r?``:t,a=new URLSearchParams(n>=0?t.slice(n+1):r?t:``),o=[...a.keys()].some(e=>e.startsWith(`tgWebAuth`)),s=[...a.keys()].some(e=>e.startsWith(`tgWebAuth`)&&a.getAll(e).length!==1),c=Object.fromEntries(a);for(let e of[...a.keys()])e.startsWith(`tgWebAuth`)&&a.delete(e);if(e.hash=i+(a.size?`${i?`?`:``}${a}`:``),w=e.hash,e.hash=i,(o||a.size)&&window.history.replaceState(window.history.state,``,e),C=i,S=a.size?Object.fromEntries(a):void 0,!o)return;let{tgWebAuthToken:l,tgWebAuthUserId:u,tgWebAuthDcId:d,tgWebAuthTest:f}=c,p=Number(d),m=f===`1`;!l||!/^[A-Za-z0-9_-]+={0,2}$/.test(l)||!u||!/^[1-9]\d*$/.test(u)||u.length>Le||BigInt(u)>Re||!/^[1-5]$/.test(d)||!oe.some(e=>e===p)||m&&p>ze||f!==void 0&&f!==`0`&&f!==`1`||s?(E=!0,C=void 0,S=void 0):(T={token:l,userId:u,dcId:p,isTest:m,messageHash:C,parameters:S},C=void 0,S=void 0)}function Ve(){return T}function He(e){T=e}function Ue(){let e=E;return E=!1,e}function We(){C=T.messageHash,S=T.parameters,T=void 0}function Ge(){T=void 0,C=void 0,S=void 0,w=``}function Ke(){window.location.hash=``}var D=(e,t,n)=>{let r=t===`thread`?void 0:t;return(n===-1?[e,r]:[e,n,r]).filter(Boolean).join(`_`)};function qe(e){if(!C)return;let t=C.split(`_`),n,r,i;if(t.length===1)n=t[0];else if(t.length===2){let e=[`thread`,`pinned`,`scheduled`].includes(t[1]);n=t[0],r=e?t[1]:`thread`,i=e?void 0:t[1]}else t.length>=3&&([n,i,r]=t);if(!n?.match(/^-?\d+$/))return;let a=[`thread`,`pinned`,`scheduled`].includes(r),o=(n===e?i:Number(i))||-1;return{chatId:n,type:r&&a?r:`thread`,threadId:o}}var Je=(e,t,n)=>{let r=new URL(window.location.href);return r.hash=D(e,t,n),r.href};function Ye(){return S}function Xe(){return w}var Ze=`#version 300 es
in vec2 aPosition;
out vec2 vTexCoord;

void main() {
  vTexCoord = vec2(aPosition.x * 0.5 + 0.5, 0.5 - aPosition.y * 0.5);
  gl_Position = vec4(aPosition, 0.0, 1.0);
}
`,Qe=`#version 300 es
precision highp float;

in vec2 vTexCoord;
out vec4 outColor;

uniform sampler2D uImage;
uniform sampler2D uCurves;
uniform vec2 uImageSize;
uniform bool uHasCurves;
uniform float uSharpen;
uniform float uShadows;
uniform float uHighlights;
uniform float uContrast;
uniform float uFade;
uniform float uSaturation;
uniform vec3 uShadowsTintColor;
uniform float uShadowsTintIntensity;
uniform vec3 uHighlightsTintColor;
uniform float uHighlightsTintIntensity;
uniform float uExposure;
uniform float uWarmth;
uniform float uGrain;
uniform float uVignette;

const float TOOL_EPSILON = 0.005;
const vec3 HS_LUMINANCE_WEIGHTING = vec3(0.3);
const vec3 SAT_LUMINANCE_WEIGHTING = vec3(0.2126, 0.7152, 0.0722);
const float PERM_TEX_UNIT = 1.0 / 256.0;
const float PERM_TEX_UNIT_HALF = 0.5 / 256.0;
const float GRAIN_SIZE = 2.3;

float getLuma(vec3 rgb) {
  return 0.299 * rgb.r + 0.587 * rgb.g + 0.114 * rgb.b;
}

vec3 rgbToHsl(vec3 color) {
  vec3 hsl;
  float fmin = min(min(color.r, color.g), color.b);
  float fmax = max(max(color.r, color.g), color.b);
  float delta = fmax - fmin;
  hsl.z = (fmax + fmin) / 2.0;
  if (delta == 0.0) {
    hsl.xy = vec2(0.0);
    return hsl;
  }

  hsl.y = hsl.z < 0.5 ? delta / (fmax + fmin) : delta / (2.0 - fmax - fmin);
  float deltaR = (((fmax - color.r) / 6.0) + (delta / 2.0)) / delta;
  float deltaG = (((fmax - color.g) / 6.0) + (delta / 2.0)) / delta;
  float deltaB = (((fmax - color.b) / 6.0) + (delta / 2.0)) / delta;
  if (color.r == fmax) {
    hsl.x = deltaB - deltaG;
  } else if (color.g == fmax) {
    hsl.x = (1.0 / 3.0) + deltaR - deltaB;
  } else {
    hsl.x = (2.0 / 3.0) + deltaG - deltaR;
  }
  hsl.x = fract(hsl.x + 1.0);
  return hsl;
}

float hueToRgb(float f1, float f2, float hue) {
  hue = fract(hue + 1.0);
  if (6.0 * hue < 1.0) return f1 + (f2 - f1) * 6.0 * hue;
  if (2.0 * hue < 1.0) return f2;
  if (3.0 * hue < 2.0) return f1 + (f2 - f1) * ((2.0 / 3.0) - hue) * 6.0;
  return f1;
}

vec3 hslToRgb(vec3 hsl) {
  if (hsl.y == 0.0) return vec3(hsl.z);
  float f2 = hsl.z < 0.5 ? hsl.z * (1.0 + hsl.y) : (hsl.z + hsl.y) - (hsl.y * hsl.z);
  float f1 = 2.0 * hsl.z - f2;
  return vec3(hueToRgb(f1, f2, hsl.x + (1.0 / 3.0)), hueToRgb(f1, f2, hsl.x), hueToRgb(f1, f2, hsl.x - (1.0 / 3.0)));
}

vec3 rgbToYuv(vec3 rgb) {
  float luma = getLuma(rgb);
  return vec3(luma, (1.0 / 1.772) * (rgb.b - luma), (1.0 / 1.402) * (rgb.r - luma));
}

vec3 yuvToRgb(vec3 yuv) {
  return vec3(
    1.402 * yuv.b + yuv.r,
    yuv.r - (0.299 * 1.402 / 0.587) * yuv.b - (0.114 * 1.772 / 0.587) * yuv.g,
    1.772 * yuv.g + yuv.r
  );
}

float easeInOutSigmoid(float value, float strength) {
  if (value > 0.5) return 1.0 - pow(2.0 - 2.0 * value, 1.0 / (1.0 - strength)) * 0.5;
  return pow(2.0 * value, 1.0 / (1.0 - strength)) * 0.5;
}

vec4 lookupCurves(float value) {
  return texelFetch(uCurves, ivec2(int(clamp(value, 0.0, 1.0) * 255.0 + 0.5), 0), 0);
}

vec3 applyLuminanceCurve(vec3 hsl) {
  hsl.y = mix(0.0, hsl.y, smoothstep(0.0, 0.1, hsl.z) * (1.0 - smoothstep(0.8, 1.0, hsl.z)));
  hsl.z = lookupCurves(hsl.z).a;
  return hsl;
}

vec3 applyRgbCurve(vec3 rgb) {
  return vec3(lookupCurves(rgb.r).r, lookupCurves(rgb.g).g, lookupCurves(rgb.b).b);
}

vec3 fadeAdjust(vec3 color, float amount) {
  vec3 faded = color + (vec3(-0.9772) * pow(color, vec3(3.0)) + vec3(1.708) * pow(color, vec3(2.0))
    + vec3(-0.1603) * color + vec3(0.2878) - color * vec3(0.9));
  return color * (1.0 - amount) + faded * amount;
}

vec3 tintRaiseShadowsCurve(vec3 color) {
  return vec3(-0.003671) * pow(color, vec3(3.0)) + vec3(0.3842) * pow(color, vec3(2.0))
    + vec3(0.3764) * color + vec3(0.2515);
}

vec3 tintShadows(vec3 texel, vec3 tintColor, float amount) {
  return clamp(mix(texel, mix(texel, tintRaiseShadowsCurve(texel), tintColor), amount), 0.0, 1.0);
}

vec3 tintHighlights(vec3 texel, vec3 tintColor, float amount) {
  vec3 raised = vec3(1.0) - tintRaiseShadowsCurve(vec3(1.0) - texel);
  return clamp(mix(texel, mix(texel, raised, vec3(1.0) - tintColor), amount), 0.0, 1.0);
}

vec4 rnm(vec2 tc) {
  float noise = sin(dot(tc, vec2(12.9898, 78.233))) * 43758.5453;
  return vec4(fract(noise), fract(noise * 1.2154), fract(noise * 1.3453), fract(noise * 1.3647)) * 2.0 - 1.0;
}

float fadeCurve(float t) {
  return t * t * t * (t * (t * 6.0 - 15.0) + 10.0);
}

float pnoise3D(vec3 p) {
  vec3 pi = PERM_TEX_UNIT * floor(p) + PERM_TEX_UNIT_HALF;
  vec3 pf = fract(p);
  float perm = rnm(pi.xy).a;
  float n000 = dot(rnm(vec2(perm, pi.z)).rgb * 4.0 - 1.0, pf);
  float n001 = dot(rnm(vec2(perm, pi.z + PERM_TEX_UNIT)).rgb * 4.0 - 1.0, pf - vec3(0.0, 0.0, 1.0));
  perm = rnm(pi.xy + vec2(0.0, PERM_TEX_UNIT)).a;
  float n010 = dot(rnm(vec2(perm, pi.z)).rgb * 4.0 - 1.0, pf - vec3(0.0, 1.0, 0.0));
  float n011 = dot(rnm(vec2(perm, pi.z + PERM_TEX_UNIT)).rgb * 4.0 - 1.0, pf - vec3(0.0, 1.0, 1.0));
  perm = rnm(pi.xy + vec2(PERM_TEX_UNIT, 0.0)).a;
  float n100 = dot(rnm(vec2(perm, pi.z)).rgb * 4.0 - 1.0, pf - vec3(1.0, 0.0, 0.0));
  float n101 = dot(rnm(vec2(perm, pi.z + PERM_TEX_UNIT)).rgb * 4.0 - 1.0, pf - vec3(1.0, 0.0, 1.0));
  perm = rnm(pi.xy + vec2(PERM_TEX_UNIT, PERM_TEX_UNIT)).a;
  float n110 = dot(rnm(vec2(perm, pi.z)).rgb * 4.0 - 1.0, pf - vec3(1.0, 1.0, 0.0));
  float n111 = dot(rnm(vec2(perm, pi.z + PERM_TEX_UNIT)).rgb * 4.0 - 1.0, pf - vec3(1.0, 1.0, 1.0));
  vec4 nx = mix(vec4(n000, n001, n010, n011), vec4(n100, n101, n110, n111), fadeCurve(pf.x));
  vec2 nxy = mix(nx.xy, nx.zw, fadeCurve(pf.y));
  return mix(nxy.x, nxy.y, fadeCurve(pf.z));
}

vec2 coordRot(vec2 tc, float angle) {
  return vec2(
    ((tc.x * 2.0 - 1.0) * cos(angle) - (tc.y * 2.0 - 1.0) * sin(angle)) * 0.5 + 0.5,
    ((tc.y * 2.0 - 1.0) * cos(angle) + (tc.x * 2.0 - 1.0) * sin(angle)) * 0.5 + 0.5
  );
}

vec4 sharpen(vec4 center, float amount) {
  vec2 step = 1.5 / uImageSize;
  vec3 around = texture(uImage, vTexCoord + vec2(-step.x, -step.y)).rgb
    + texture(uImage, vTexCoord + vec2(step.x, -step.y)).rgb
    + texture(uImage, vTexCoord + vec2(-step.x, step.y)).rgb
    + texture(uImage, vTexCoord + vec2(step.x, step.y)).rgb;
  return vec4(clamp(center.rgb * (1.0 + 4.0 * amount) - around * amount, 0.0, 1.0), center.a);
}

void main() {
  vec4 result = texture(uImage, vTexCoord);

  if (uSharpen > TOOL_EPSILON) {
    result = sharpen(result, uSharpen);
  }

  if (uHasCurves) {
    result.rgb = applyRgbCurve(hslToRgb(applyLuminanceCurve(rgbToHsl(result.rgb))));
  }

  float hsLuminance = dot(result.rgb, HS_LUMINANCE_WEIGHTING);
  float shadow = clamp(
    (pow(hsLuminance, 1.0 / uShadows) + (-0.76) * pow(hsLuminance, 2.0 / uShadows)) - hsLuminance, 0.0, 1.0
  );
  float highlight = clamp(
    (1.0 - (pow(1.0 - hsLuminance, 1.0 / (2.0 - uHighlights))
      + (-0.8) * pow(1.0 - hsLuminance, 2.0 / (2.0 - uHighlights)))) - hsLuminance,
    -1.0,
    0.0
  );
  vec3 hsResult = (hsLuminance + shadow + highlight) * (result.rgb / max(hsLuminance, 1e-5));
  float contrastedLuminance = ((hsLuminance - 0.5) * 1.5) + 0.5;
  float whiteInterp = contrastedLuminance * contrastedLuminance * contrastedLuminance;
  float whiteTarget = clamp(uHighlights, 1.0, 2.0) - 1.0;
  hsResult = mix(hsResult, vec3(1.0), clamp(whiteInterp * whiteTarget, 0.0, 1.0));
  float invContrastedLuminance = 1.0 - contrastedLuminance;
  float blackInterp = invContrastedLuminance * invContrastedLuminance * invContrastedLuminance;
  float blackTarget = 1.0 - clamp(uShadows, 0.0, 1.0);
  hsResult = mix(hsResult, vec3(0.0), clamp(blackInterp * blackTarget, 0.0, 1.0));
  result.rgb = hsResult;

  result.rgb = clamp((result.rgb - vec3(0.5)) * uContrast + vec3(0.5), 0.0, 1.0);

  if (abs(uFade) > TOOL_EPSILON) {
    result.rgb = fadeAdjust(result.rgb, uFade);
  }

  float satLuminance = dot(result.rgb, SAT_LUMINANCE_WEIGHTING);
  result.rgb = clamp(mix(vec3(satLuminance), result.rgb, uSaturation), 0.0, 1.0);

  if (uShadowsTintIntensity > TOOL_EPSILON) {
    result.rgb = tintShadows(result.rgb, uShadowsTintColor, uShadowsTintIntensity * 2.0);
  }

  if (uHighlightsTintIntensity > TOOL_EPSILON) {
    result.rgb = tintHighlights(result.rgb, uHighlightsTintColor, uHighlightsTintIntensity * 2.0);
  }

  if (abs(uExposure) > TOOL_EPSILON) {
    float mag = uExposure * 1.045;
    float expPower = 1.0 + abs(mag);
    if (mag < 0.0) expPower = 1.0 / expPower;
    result.rgb = vec3(1.0) - pow(max(vec3(1.0) - result.rgb, 0.0), vec3(expPower));
  }

  if (abs(uWarmth) > TOOL_EPSILON) {
    vec3 yuvVec = uWarmth > 0.0 ? vec3(0.1765, -0.1255, 0.0902) : -vec3(0.0588, 0.1569, -0.1255);
    vec3 yuvColor = rgbToYuv(result.rgb);
    yuvColor += 0.375 * uWarmth * sin(yuvColor.r * 3.14159) * yuvVec;
    result.rgb = clamp(yuvToRgb(yuvColor), 0.0, 1.0);
  }

  if (uGrain > TOOL_EPSILON) {
    vec2 rotCoords = coordRot(vTexCoord, 1.425);
    vec3 noise = vec3(pnoise3D(vec3(rotCoords * (uImageSize / GRAIN_SIZE), 0.0)));
    float luminance = getLuma(result.rgb);
    float lum = smoothstep(0.2, 0.0, luminance) + luminance;
    noise = mix(noise, vec3(0.0), pow(lum, 4.0));
    result.rgb = clamp(result.rgb + noise * uGrain, 0.0, 1.0);
  }

  if (uVignette > TOOL_EPSILON) {
    float radDist = length(vTexCoord - 0.5) / sqrt(0.5);
    float mag = easeInOutSigmoid(radDist * 0.7, 0.62) * uVignette * 0.645;
    result.rgb = mix(pow(result.rgb, vec3(1.0 / (1.0 - mag))), vec3(0.0), mag * mag);
  }

  outColor = result;
}
`,$e=new Float32Array([-1,-1,1,-1,-1,1,1,1]),O;function et(){return O??=typeof OffscreenCanvas<`u`&&!!new OffscreenCanvas(1,1).getContext(`webgl2`),O}function tt(){let e=new OffscreenCanvas(1,1),t=e.getContext(`webgl2`,{premultipliedAlpha:!1,preserveDrawingBuffer:!0});if(!t)return;let n=it(t);if(n)return nt(e,t,n)}function nt(e,t,n){let r=e=>t.getUniformLocation(n,e),i,a;t.useProgram(n);let o=t.createBuffer();t.bindBuffer(t.ARRAY_BUFFER,o),t.bufferData(t.ARRAY_BUFFER,$e,t.STATIC_DRAW);let s=t.getAttribLocation(n,`aPosition`);t.enableVertexAttribArray(s),t.vertexAttribPointer(s,2,t.FLOAT,!1,0,0),t.activeTexture(t.TEXTURE1),A(t,t.NEAREST),c({}),t.activeTexture(t.TEXTURE0),A(t,t.LINEAR),t.uniform1i(r(`uImage`),0),t.uniform1i(r(`uCurves`),1);function c(e){t.texImage2D(t.TEXTURE_2D,0,t.RGBA,256,1,0,t.RGBA,t.UNSIGNED_BYTE,Ce(e)),i=e}function l(n,{width:o,height:s},l){(e.width!==o||e.height!==s)&&(e.width=o,e.height=s),t.viewport(0,0,o,s),n!==a&&(t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,n),a=rt(n)?n:void 0);let{curves:u}=l,d=!(!u||je(u));d&&u!==i&&(t.activeTexture(t.TEXTURE1),c(u),t.activeTexture(t.TEXTURE0));let f=Se(l);return t.uniform2f(r(`uImageSize`),o,s),t.uniform1i(r(`uHasCurves`),Number(d)),t.uniform1f(r(`uSharpen`),f.sharpen),t.uniform1f(r(`uShadows`),f.shadows),t.uniform1f(r(`uHighlights`),f.highlights),t.uniform1f(r(`uContrast`),f.contrast),t.uniform1f(r(`uFade`),f.fade),t.uniform1f(r(`uSaturation`),f.saturation),t.uniform3fv(r(`uShadowsTintColor`),f.shadowsTintColor),t.uniform1f(r(`uShadowsTintIntensity`),f.shadowsTintIntensity),t.uniform3fv(r(`uHighlightsTintColor`),f.highlightsTintColor),t.uniform1f(r(`uHighlightsTintIntensity`),f.highlightsTintIntensity),t.uniform1f(r(`uExposure`),f.exposure),t.uniform1f(r(`uWarmth`),f.warmth),t.uniform1f(r(`uGrain`),f.grain),t.uniform1f(r(`uVignette`),f.vignette),t.drawArrays(t.TRIANGLE_STRIP,0,4),e}function u(){t.getExtension(`WEBGL_lose_context`)?.loseContext()}return{render:l,dispose:u}}function rt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap}function it(e){let t=e.createProgram(),n=k(e,e.VERTEX_SHADER,Ze),r=k(e,e.FRAGMENT_SHADER,Qe);if(n&&r)return e.attachShader(t,n),e.attachShader(t,r),e.linkProgram(t),e.getProgramParameter(t,e.LINK_STATUS)?t:void 0}function k(e,t,n){let r=e.createShader(t);if(r)return e.shaderSource(r,n),e.compileShader(r),e.getShaderParameter(r,e.COMPILE_STATUS)?r:void 0}function A(e,t){let n=e.createTexture();return e.bindTexture(e.TEXTURE_2D,n),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),n}function j(e,t,n,r=!0){t.points.length<2||(e.save(),t.tool===`eraser`?(e.globalCompositeOperation=`destination-out`,e.strokeStyle=`rgba(0,0,0,1)`,e.lineWidth=t.brushSize*2):t.tool===`neon`?(e.shadowColor=t.color,e.shadowBlur=t.brushSize*2*n,e.strokeStyle=t.color,e.lineWidth=t.brushSize*.5):t.tool===`brush`?(e.globalAlpha=.4,e.strokeStyle=t.color,e.lineWidth=t.brushSize*2):(e.strokeStyle=t.color,e.lineWidth=t.brushSize),e.lineCap=`round`,e.lineJoin=`round`,t.tool===`arrow`?at(e,t,r):M(e,t),e.restore())}function at(e,t,n){if(t.points.length<2)return;let r=t.points[t.points.length-1];if(M(e,t),!n)return;let i=t.points.findLast(e=>Math.hypot(r.x-e.x,r.y-e.y)>t.brushSize/2)??t.points[0],a=Math.atan2(r.y-i.y,r.x-i.x),o=t.completedAt?Date.now()-t.completedAt:200,s=1-(1-Math.min(o/200,1))**3,c=t.brushSize*3*s;e.beginPath(),e.moveTo(r.x,r.y),e.lineTo(r.x-c*Math.cos(a-Math.PI/6),r.y-c*Math.sin(a-Math.PI/6)),e.moveTo(r.x,r.y),e.lineTo(r.x-c*Math.cos(a+Math.PI/6),r.y-c*Math.sin(a+Math.PI/6)),e.stroke()}function M(e,t){let{points:n}=t,r=n.length-1;e.beginPath(),e.moveTo(n[0].x,n[0].y);for(let t=1;t<r-1;t++){let r=n[t],i=n[t+1];e.quadraticCurveTo(r.x,r.y,(r.x+i.x)/2,(r.y+i.y)/2)}let i=n[r-1];e.quadraticCurveTo(i.x,i.y,n[r].x,n[r].y),e.stroke()}function ot(e,t,n,r,i){let a=i&&!n.includes(i);if(n.length===0&&!a)return;let{width:o,height:s}=e.canvas;(t.width!==o||t.height!==s)&&(t.width=o,t.height=s);let c=t.getContext(`2d`);c.resetTransform(),c.clearRect(0,0,o,s),c.setTransform(r);let l=Math.hypot(r.a,r.b);n.forEach(e=>{j(c,e,l)}),a&&j(c,i,l,!1),e.drawImage(t,0,0)}function N(){return{paint:new OffscreenCanvas(1,1)}}function st(e){e.adjustments&&e.adjustments.dispose(),e.adjustments=void 0}function P({ctx:e,frame:t,sourceSize:n,doc:r,scratch:i,isCropMode:a,shouldRequireAdjustments:o,currentAction:s,layerFrames:c,time:l}){let{width:u,height:d}=e.canvas,f=ut(t,n,r,i,o);e.clearRect(0,0,u,d),r.background&&ct(e,r.background),e.imageSmoothingQuality=`high`,e.save(),lt(e,n,r,a),e.drawImage(f,0,0);let p=e.getTransform();e.restore(),ot(e,i.paint,r.paint,p,s),c&&r.layers?.length&&Me(e,r.layers,{width:u,height:d},{frames:c,time:l})}function ct(e,{top:t,bottom:n}){let{width:r,height:i}=e.canvas,a=e.createLinearGradient(0,0,0,i);a.addColorStop(0,t),a.addColorStop(1,n),e.fillStyle=a,e.fillRect(0,0,r,i)}function lt(e,t,n,r){let{crop:i}=n,{quarterTurns:a,flipH:o}=i,{width:s,height:c}=xe(t.width,t.height,a),{width:l,height:u}=e.canvas;r?e.scale(l/s,u/c):(e.scale(l/i.cropperWidth,u/i.cropperHeight),e.translate(-i.cropperX,-i.cropperY));let d=we(i,t,!!n.background);Ee(e,t,Te(i),o,a,d)}function ut(e,t,n,r,i){if(!Fe(n))return e;if(r.adjustments===void 0&&(r.adjustments=tt()||!1),!r.adjustments){if(i)throw Error(`adjustmentsUnavailable`);return e}return r.adjustments.render(e,t,n)}var dt=1e3;async function ft(e,{time:t,doc:n,sourceSize:r,maxSide:i,mimeType:a,quality:o,layerFrames:s}){let c=document.createElement(`video`);c.muted=!0,c.src=e;try{await F(c,t);let e=Ie(n.crop,i),l=new OffscreenCanvas(e.width,e.height),u=t-(n.trim?.start??0);return P({ctx:l.getContext(`2d`),frame:c,sourceSize:r,doc:n,scratch:N(),layerFrames:s,time:u}),{blob:await l.convertToBlob({type:a,quality:o}),...e,time:u}}finally{c.removeAttribute(`src`),c.load()}}function F(e,t){return new Promise((n,r)=>{e.addEventListener(`error`,r,{once:!0}),e.addEventListener(`loadeddata`,()=>{t?(e.addEventListener(`seeked`,()=>n(),{once:!0}),e.currentTime=t):n()},{once:!0})})}function pt(e,t){return new Promise(n=>{let r=window.setTimeout(n,dt);e.addEventListener(`seeked`,()=>{clearTimeout(r),n()},{once:!0}),e.currentTime=t})}var I=30,mt=3;async function L(e,t,{shouldRenderText:n,isFirstFrameOnly:r}={}){let i={};if(!e?.length)return i;await Ae(e);let a=(await Promise.allSettled(e.map(async a=>{if(a.type===`photo`){let e=await createImageBitmap(await y(a.photo.dataUrl));i[a.id]={frames:[e],frameRate:1};return}if(a.type!==`sticker`){if(n&&Oe(a)){let e=a.type===`widget`?Pe(a,t):De(a,t);i[a.id]={frames:[e],frameRate:1,frameWidth:t.width}}return}let o=a.sticker;if(i[o.id])return;let s=Math.max(...e.map(e=>e.sticker?.id===o.id?ke(e,t).width:0)),c=Math.min(Math.ceil(s),512);i[o.id]={frames:[],frameRate:I},i[o.id]=await _t(o,c,!!r).catch(()=>({frames:[],frameRate:I}))}))).find(e=>e.status===`rejected`);if(a)throw x(i),a.reason;return i}function R(e,t){return!!e?.some(({sticker:e})=>e&&!t[e.id]?.frames.length)}function ht(e){return!!e?.some(({sticker:e})=>e&&z(e))}function z(e){return!!(e.isLottie||e.isVideo&&pe)}function gt(e){return Math.max(0,...Object.values(e).map(({frames:e,frameRate:t})=>e.length>1?e.length/t:0))}async function _t(e,t,r){let i=e.isVideo&&!pe,a=n(e,i?`preview`:`inline`),o=await te(a,ie.BlobUrl);return e.isLottie?vt(o,t,r):e.isVideo&&!i?yt(o,t,r):{frames:[await createImageBitmap(await(await fetch(o)).blob())],frameRate:I}}async function vt(e,t,n){let r=me(),i=I,a=0;await b({name:`tlottie:init`,args:[r,e,t,!0,void 0,void 0,(e,t,n)=>{i=1e3/t,a=n}]},0);let o=[],s=n?1:a;try{for(let e=0;e<s;e++)await b({name:`tlottie:renderFrames`,args:[r,e,void 0,(e,t)=>{o[e]=t}]},0)}finally{b({name:`tlottie:destroy`,args:[r]},0)}return{frames:o.filter(Boolean),frameRate:i}}async function yt(e,t,n){let r=document.createElement(`video`);r.muted=!0,r.src=e,await new Promise(e=>{r.addEventListener(`loadeddata`,e,{once:!0}),r.addEventListener(`error`,e,{once:!0})});let i=Math.min(r.duration||0,mt),a=n?1:Math.max(1,Math.floor(i*I)),{videoWidth:o,videoHeight:s}=r,c=Math.min(t/Math.max(o,s),1),l={resizeWidth:Math.ceil(o*c),resizeHeight:Math.ceil(s*c),resizeQuality:`high`},u=[];for(let e=0;e<a;e++)await pt(r,e/I),u.push(await createImageBitmap(r,l));return r.removeAttribute(`src`),r.load(),{frames:u,frameRate:I}}var B;function V(){if(!B){let e=new Worker(new URL(new URL(`../videoProcessing.worker-C2HqUkAt.js`,import.meta.url).href,``+import.meta.url),{type:`module`});B=ve(e,void 0,`videoProcessing`)}return B}function H(e){return V().request(e)}function U(e){V().cancelCallback(e)}var bt=/\.[^/.]+$/,W=[],G;function xt(e,t,n){return new Promise((r,i)=>{W.push({key:e,attachment:t,onProgress:n,resolve:r,reject:i}),W.length===1&&!G&&window.addEventListener(`beforeunload`,J),K()})}function St(e){if(G?.key===e){G.progressCallback&&U(G.progressCallback);return}let t=W.findIndex(t=>t.key===e);if(t!==-1){let[e]=W.splice(t,1);e.resolve(void 0)}}async function K(){if(G)return;if(G=W.shift(),!G){window.removeEventListener(`beforeunload`,J);return}let e=G;try{e.resolve(await Ct(e))}catch(t){e.reject(t)}finally{G=void 0,K()}}async function Ct(e){let{attachment:t,onProgress:n}=e,{videoProcessing:r,editState:i}=t;if(!r||!i)return t;let a=e=>n(e);e.progressCallback=a,n(0);let o=ue.has(t.mimeType),s=await q(o?await fe(t.sourceBlobUrl):t.blob||await fe(t.blobUrl),i.document,r,a,o);if(!s||a.isCanceled)return;let c=s.duration??t.quick?.duration,l={...t,blob:s.blob,blobUrl:URL.createObjectURL(s.blob),mimeType:`video/mp4`,filename:t.filename.replace(bt,`.mp4`),size:s.blob.size,quick:{width:s.width,height:s.height,duration:c},sourceBlobUrl:void 0,editState:void 0,videoProcessing:void 0};return be(t,[l]),l}async function q(e,t,n,r,i){let a=await L(t.layers,n.outputSize,{shouldRenderText:!0});if(r.isCanceled){x(a);return}if(R(t.layers,a))throw x(a),Error(`decodeFailed`);let o={...n,doc:t,layerFrames:a},{audio:s}=n,c=i?s?s.end-s.start:gt(a):void 0,l=await H(i?{name:`exportAnimation`,args:[e,{...o,duration:c},r]}:{name:`exportVideo`,args:[e,{...o,trim:t.trim,isMuted:t.isMuted,volume:t.volume},r]}).finally(()=>{x(a)});if(!l||!s)return l&&{...l,duration:c};let{blob:u,...d}=s,f=await H({name:`addMusic`,args:[l.blob,{musicFile:u,...d,volume:t.musicVolume},r]});return f&&{...l,...f,duration:c}}function J(e){e.preventDefault()}var Y=new Map,X=new Map,Z=new Set;function wt(e,t,n){return`${e}:${n?`${n}:`:``}${t}`}function Tt(e){return Z.add(e),()=>{Z.delete(e)}}function Et(){Z.forEach(({flush:e})=>e())}function Dt(){Y.clear(),X.clear(),Z.forEach(({reset:e})=>e())}function Ot(e,t){[Y,X].forEach(n=>{let r=n.get(e);r&&(n.delete(e),n.set(t,r))})}var kt=`image/jpeg`,At=[[l.Main,`WalletMenuItem`,`openWallet`],[l.Main,`TelegramPremium`,`openPremium`],[l.Main,`MenuStars`,`openStars`],[l.Main,`GramEarnings`,`openTon`],[l.Main,`MenuSendGift`,`sendGift`],[l.Main,`AskAQuestion`,`askQuestion`],[l.Main,`MenuTelegramFaq`,`openFaq`],[l.Main,`MenuPrivacyPolicy`,`openPrivacyPolicy`],[l.Main,`LogOutTitle`,`logOut`],[l.EditProfile,`SettingsBirthday`,`setBirthday`],[l.GeneralChatBackground,`UploadImage`,`uploadWallpaper`],[l.GeneralChatBackground,`ThemeResetToDefaults`,`resetWallpaper`],[l.ActiveSessions,`TerminateAllSessions`,`terminateAllSessions`],[l.ActiveWebsites,`AuthSessionsLogOutApplications`,`terminateAllWebSessions`],[l.Privacy,`SettingsItemPrivacyPasskeys`,`openPasskeys`],[l.Privacy,`DeleteAccountIfAwayFor`,`setAccountTtl`]];function jt(e,t){return At.find(([n,r])=>n===e&&r===t)?.[2]}function Mt(e,n=ce()){let r=t();switch(e){case`openWallet`:r.openWalletModal({tabId:n});break;case`openPremium`:r.openPremiumModal({tabId:n});break;case`openStars`:r.openStarsBalanceModal({tabId:n});break;case`openTon`:r.openStarsBalanceModal({currency:`TON`,tabId:n});break;case`sendGift`:r.openGiftRecipientPicker({tabId:n});break;case`openFaq`:r.openUrl({url:se,tabId:n});break;case`openPrivacyPolicy`:r.openUrl({url:de,tabId:n});break;case`uploadWallpaper`:Nt(n);break;case`resetWallpaper`:Ft();break;case`openPasskeys`:i().settings.passkeys?Rt(n):Lt(n,()=>p().loadPasskeys(),()=>Rt(n));break;case`setBirthday`:zt(n);break;case`setAccountTtl`:Lt(n,()=>p().loadAccountDaysTtl(),()=>Bt(n));break;default:r.openSettingsConfirmation({confirmation:e,tabId:n})}}function Nt(e){t().openSettingsScreen({screen:l.GeneralChatBackground,tabId:e}),!ee(i())&&Pt()}function Pt(){ye(kt,e=>{let n=he(e.target.files);n?.length&&t().uploadWallpaper(n[0])},!0)}function Ft(){let e=s(i());t().setThemeSettings({theme:e,...m(e)})}function It(e){re(),Dt(),t().clearMessageWidgetStorage(),t().showNotification({message:{key:`SettingsDataClearMediaDone`},tabId:e})}async function Lt(e,t,n){let{contentKey:r,settingsScreen:a}=d(i(),e).leftColumn;await t();let{leftColumn:o}=d(i(),e);o.contentKey===r&&o.settingsScreen===a&&n()}function Rt(e){let{openPasskeyModal:n,openSettingsScreen:r}=t(),{passkeys:a}=i().settings;a?a.length?r({screen:l.Passkeys,tabId:e}):n({tabId:e}):r({screen:l.Privacy,highlight:{langKey:`SettingsItemPrivacyPasskeys`},tabId:e})}function zt(e){let n=i(),a=n.currentUserId?r(n,n.currentUserId)?.birthday:void 0;t().openBirthdaySetupModal({currentBirthday:a,tabId:e})}function Bt(e){let{accountDaysTtl:n}=i().settings;n&&t().openDeleteAccountModal({days:n,tabId:e})}var Vt=`tg://settings/`,Q=`/`,Ht=new Map([[`search`,[l.Search]],[`edit`,[l.EditProfile]],[`edit/first-name`,[l.EditProfile,`FirstName`]],[`edit/last-name`,[l.EditProfile,`LastName`]],[`edit/bio`,[l.EditProfile,`UserBio`]],[`edit/birthday`,[l.EditProfile,`SettingsBirthday`]],[`edit/username`,[l.EditProfile,`Username`]],[`edit/channel`,[l.EditProfile,`PersonalChannelTitle`]],[`edit/log-out`,[l.Main,`LogOutTitle`]],[`premium`,[l.Main,`TelegramPremium`]],[`stars`,[l.Main,`MenuStars`]],[`ton`,[l.Main,`GramEarnings`]],[`send-gift`,[l.Main,`MenuSendGift`]],[`devices`,[l.ActiveSessions]],[`devices/terminate-sessions`,[l.ActiveSessions,`TerminateAllSessions`,{requires:`hasOtherSessions`}]],[`devices/auto-terminate`,[l.ActiveSessions,`IfInactiveFor`]],[`folders`,[l.Folders]],[`folders/tab-view`,[l.Folders,`TabsPosition`]],[`folders/show-tags`,[l.Folders,`ShowFolderTags`]],[`folders/create`,[l.Folders,`CreateNewFilter`,{requires:`canCreateFolder`}]],[`notifications`,[l.Notifications]],[`notifications/private-chats`,[l.Notifications,`AutodownloadPrivateChats`]],[`notifications/private-chats/show`,[l.Notifications,`NotificationsForPrivateChats`]],[`notifications/groups`,[l.Notifications,`FilterGroups`]],[`notifications/groups/show`,[l.Notifications,`NotificationsForGroups`]],[`notifications/channels`,[l.Notifications,`FilterChannels`]],[`notifications/channels/show`,[l.Notifications,`NotificationsForChannels`]],[`notifications/new-contacts`,[l.Notifications,`ContactJoined`]],[`notifications/pinned-messages`,[l.Notifications,`PinnedMessagesNotifications`]],[`privacy`,[l.Privacy]],[`privacy/blocked`,[l.PrivacyBlockedUsers]],[`privacy/active-websites`,[l.ActiveWebsites]],[`privacy/active-websites/disconnect-all`,[l.ActiveWebsites,`AuthSessionsLogOutApplications`]],[`privacy/passcode`,[l.PasscodeDisabled]],[`privacy/passcode/disable`,[l.PasscodeEnabled,`PasscodeTurnOff`]],[`privacy/passcode/change`,[l.PasscodeEnabled,`PasscodeChange`]],[`privacy/passcode/auto-lock`,[l.PasscodeEnabled,`PasscodeAutoLockTitle`]],[`privacy/2sv`,[l.TwoFaDisabled]],[`privacy/2sv/change`,[l.TwoFaEnabled,`ChangePassword`]],[`privacy/2sv/disable`,[l.TwoFaEnabled,`TurnPasswordOff`]],[`privacy/2sv/change-email`,[l.TwoFaEnabled,`SetRecoveryEmail`]],[`privacy/passkey`,[l.Privacy,`SettingsItemPrivacyPasskeys`,{requires:`arePasskeysAvailable`}]],[`privacy/auto-delete`,[l.AutoDeleteMessages]],[`privacy/auto-delete/set-custom`,[l.AutoDeleteMessages,`SetCustomTime`]],[`privacy/phone-number`,[l.PrivacyPhoneNumber]],[`privacy/last-seen`,[l.PrivacyLastSeen]],[`privacy/last-seen/hide-read-time`,[l.PrivacyLastSeen,`HideReadTime`]],[`privacy/profile-photos`,[l.PrivacyProfilePhoto]],[`privacy/bio`,[l.PrivacyBio]],[`privacy/birthday`,[l.PrivacyBirthday]],[`privacy/gifts`,[l.PrivacyGifts]],[`privacy/gifts/show-icon`,[l.PrivacyGifts,`PrivacyDisplayGiftsButton`]],[`privacy/gifts/accepted-types`,[l.PrivacyGifts,`PrivacyAcceptedGiftTitle`]],[`privacy/saved-music`,[l.PrivacySavedMusic]],[`privacy/forwards`,[l.PrivacyForwarding]],[`privacy/calls`,[l.PrivacyPhoneCall]],[`privacy/calls/p2p`,[l.PrivacyPhoneCall,`PrivacyP2P`]],[`privacy/voice`,[l.PrivacyVoiceMessages]],[`privacy/messages`,[l.PrivacyMessages]],[`privacy/invites`,[l.PrivacyGroupChats]],[`privacy/archive-and-mute`,[l.Privacy,`ArchiveAndMute`,{requires:`canDisplayAutoarchiveSetting`}]],[`privacy/self-destruct`,[l.Privacy,`DeleteAccountIfAwayFor`]],[`data`,[l.DataStorage]],[`data/auto-download/wifi/photos`,[l.DataStorage,`AutoDownloadPhotosTitle`]],[`data/auto-download/wifi/videos`,[l.DataStorage,`AutoDownloadVideosTitle`]],[`data/auto-download/wifi/files`,[l.DataStorage,`AutoDownloadFilesTitle`]],[`data/storage/clear-cache`,[l.DataStorage,`SettingsDataClearMediaCache`]],[`data/show-18-content`,[l.Privacy,`SettingsSensitiveDisableFiltering`,{requires:`canChangeSensitive`}]],[`appearance`,[l.General]],[`appearance/themes`,[l.General,`ColorTheme`]],[`appearance/night-mode`,[l.General,`EmptyChatAppearanceDark`]],[`appearance/auto-night-mode`,[l.General,`EmptyChatAppearanceSystem`]],[`appearance/text-size`,[l.General,`TextSize`]],[`appearance/wallpapers`,[l.GeneralChatBackground]],[`appearance/wallpapers/set`,[l.GeneralChatBackgroundColor]],[`appearance/wallpapers/choose-photo`,[l.GeneralChatBackground,`UploadImage`]],[`appearance/stickers-and-emoji`,[l.Stickers]],[`appearance/stickers-and-emoji/emoji`,[l.CustomEmoji]],[`appearance/stickers-and-emoji/emoji/suggest`,[l.CustomEmoji,`SuggestAnimatedEmoji`,{requires:`areCustomEmojiSetsLoaded`}]],[`appearance/stickers-and-emoji/emoji/quick-reaction`,[l.QuickReaction]],[`appearance/stickers-and-emoji/suggest-by-emoji`,[l.Stickers,`SuggestStickers`]],[`appearance/stickers-and-emoji/dynamic-order`,[l.Stickers,`InstalledStickersDynamicPackOrder`]],[`power-saving`,[l.Performance]],[`power-saving/videos`,[l.Performance,`SettingsPerformanceAutoplayVideo`]],[`power-saving/gifs`,[l.Performance,`SettingsPerformanceAutoplayGif`]],[`power-saving/stickers`,[l.Performance,`SettingsPerformanceStickers`]],[`power-saving/emoji`,[l.Performance,`SettingsPerformanceAnimatedEmoji`]],[`power-saving/transitions`,[l.Performance,`SettingsPerformanceInterfaceAnimations`]],[`language`,[l.Language]],[`language/show-button`,[l.Language,`ShowTranslateButton`]],[`language/translate-chats`,[l.Language,`ShowTranslateChatButton`]],[`language/do-not-translate`,[l.DoNotTranslate]]]),Ut=new Map([[`edit_profile`,`edit`],[`my-profile/edit`,`edit`],[`auto_delete`,`privacy/auto-delete`],[`phone_privacy`,`privacy/phone-number`],[`theme`,`appearance`],[`themes`,`appearance`],[`appearance/animations`,`power-saving`],[`appearance/stickers-and-emoji/emoji/dynamic-order`,`appearance/stickers-and-emoji/dynamic-order`]]);function Wt(e,t){for(let[n,[r,i]]of Ht)if(r===e&&i===t)return`${Vt}${n}`}function Gt(e,t){let n=t.split(Q);for(;n.length;){let t=n.join(Q),r=Ht.get(Ut.get(t)||t),i=r&&Kt(e,r);if(i)return i;n.pop()}}function Kt(e,[t,n,r]){let i=u(e,t);if(!(i===void 0||n&&i!==t)&&(!r?.requires||ne(e)[r.requires]))return{screen:i,highlight:n?{langKey:n}:void 0,action:n?jt(t,n):void 0}}var qt={CHAT_RESTRICTED:`ErrorChatRestricted`,CHAT_SEND_POLL_FORBIDDEN:`ErrorChatSendPollForbidden`,CHAT_SEND_STICKERS_FORBIDDEN:`ErrorChatSendStickersForbidden`,CHAT_SEND_GIFS_FORBIDDEN:`ErrorChatSendGifsForbidden`,CHAT_SEND_MEDIA_FORBIDDEN:`ErrorChatSendMediaForbidden`,CHAT_LINK_EXISTS:`ErrorChatLinkExists`,SLOWMODE_WAIT_X:`ErrorSlowmodeWaitX`,USER_BANNED_IN_CHANNEL:`ErrorUserBannedInChannel`,USER_IS_BLOCKED:`ErrorUserIsBlocked`,YOU_BLOCKED_USER:`ErrorYouBlockedUser`,IMAGE_PROCESS_FAILED:`ErrorImageProcessFailed`,MEDIA_EMPTY:`ErrorMediaEmpty`,MEDIA_GROUPED_INVALID:`ErrorMediaGroupedInvalid`,MEDIA_NEW_INVALID:`ErrorMediaNewInvalid`,MESSAGE_NOT_MODIFIED:`ErrorMessageNotModified`,MEDIA_INVALID:`ErrorMediaInvalid`,PASSWORD_HASH_INVALID:`ErrorIncorrectPassword`,PHOTO_EXT_INVALID:`ErrorPhotoExtInvalid`,PHOTO_INVALID_DIMENSIONS:`ErrorPhotoInvalidDimensions`,PHOTO_SAVE_FILE_INVALID:`ErrorPhotoSaveFileInvalid`,MESSAGE_DELETE_FORBIDDEN:`ErrorMessageDeleteForbidden`,MESSAGE_POLL_CLOSED:`ErrorMessagePollClosed`,MESSAGE_EDIT_TIME_EXPIRED:`ErrorMessageEditTimeExpired`,PINNED_DIALOGS_TOO_MUCH:`ErrorPinnedDialogsTooMuch`,CHANNEL_PRIVATE:`ErrorChannelPrivate`,MEDIA_CAPTION_TOO_LONG:`ErrorMediaCaptionTooLong`,ADDRESS_STREET_LINE1_INVALID:`ErrorAddressStreetInvalid`,ADDRESS_STREET_LINE2_INVALID:`ErrorAddressStreetInvalid`,ADDRESS_CITY_INVALID:`ErrorAddressCityInvalid`,ADDRESS_COUNTRY_INVALID:`ErrorAddressCountryInvalid`,ADDRESS_POSTCODE_INVALID:`ErrorAddressPostcodeInvalid`,ADDRESS_STATE_INVALID:`ErrorAddressStateInvalid`,REQ_INFO_NAME_INVALID:`ErrorReqInfoNameInvalid`,REQ_INFO_PHONE_INVALID:`ErrorReqInfoPhoneInvalid`,REQ_INFO_EMAIL_INVALID:`ErrorReqInfoEmailInvalid`,LINK_NOT_MODIFIED:`ErrorLinkNotModified`,MESSAGE_TOO_LONG:`ErrorMessageTooLongText`,SERVICE_WORKER_DISABLED:`ErrorServiceWorkerDisabled`,FRESH_RESET_AUTHORISATION_FORBIDDEN:`ErrorFreshSessionLogout`,BOTS_TOO_MUCH:`ErrorBotsTooMuch`,BOT_GROUPS_BLOCKED:`ErrorBotGroupsBlocked`,USERS_TOO_MUCH:`ErrorUsersTooMuch`,USER_CHANNELS_TOO_MUCH:`ErrorUserChannelsTooMuch`,USER_KICKED:`ErrorUserKicked`,USER_NOT_MUTUAL_CONTACT:`ErrorUserNotMutualContact`,USER_PRIVACY_RESTRICTED:`ErrorUserPrivacyRestricted`,INVITE_HASH_EMPTY:`ErrorInviteHashEmpty`,INVITE_HASH_EXPIRED:`ErrorInviteHashExpired`,INVITE_HASH_INVALID:`ErrorInviteHashInvalid`,CHANNELS_TOO_MUCH:`ErrorChannelsTooMuch`,USER_ALREADY_PARTICIPANT:`ErrorUserAlreadyParticipant`,SCHEDULE_DATE_INVALID:`ErrorScheduleDateInvalid`,WALLPAPER_DIMENSIONS_INVALID:`ErrorWallpaperDimensionsInvalid`,ADMINS_TOO_MUCH:`ErrorAdminsTooMuch`,ADMIN_RANK_EMOJI_NOT_ALLOWED:`ErrorAdminRankEmojiNotAllowed`,ADMIN_RANK_INVALID:`ErrorAdminRankInvalid`,FRESH_CHANGE_ADMINS_FORBIDDEN:`ErrorFreshAdmin`,SESSION_TOO_FRESH:`ErrorSessionTooFresh`,SESSION_IS_FRESH:`ErrorSessionTooFresh`,INPUT_USER_DEACTIVATED:`ErrorInputUserDeactivated`,BOT_PRECHECKOUT_TIMEOUT:`ErrorBotPrecheckoutTimeout`,PROVIDER_ACCOUNT_TIMEOUT:`ErrorProviderAccountTimeout`,STARGIFT_CONVERT_TOO_OLD:`ErrorStargiftConvertTooOld`,SUBSCRIPTION_ALREADY_ACTIVE:`ErrorSubscriptionAlreadyActive`,PEERS_LIST_EMPTY:`ErrorPeersListEmpty`,PAID_MEDIA_FORBIDDEN:`ErrorPaidMediaForbidden`,USER_DISALLOWED_STARGIFTS:`SendDisallowError`,STARGIFT_NOT_FOUND:`GiftWasNotFound`,STARGIFT_ONCHAIN_NOT_FOR_SALE:`ErrorStarGiftOnchainNotForSale`,STARGIFT_ONCHAIN_ITEM_NOT_FOUND:`ErrorStarGiftOnchainNotForSale`,STARGIFT_ONCHAIN_SALE_ACTIVE:`ErrorStarGiftOnchainSaleActive`,STARGIFT_ONCHAIN_PRICE_INVALID:`ErrorStarGiftOnchainPrice`,STARGIFT_ONCHAIN_SALE_INACTIVE:`ErrorStarGiftOnchainInactive`,STARGIFT_ONCHAIN_SALE_DISABLED:`ErrorStarGiftOnchainDisabled`,STARGIFT_ONCHAIN_NOT_OWNER:`ErrorStarGiftOnchainNotOwner`,STARGIFT_ONCHAIN_PRICE_CHANGED:`GiftOnchainErrorPriceChanged`,STARGIFT_ONCHAIN_SELF_PURCHASE:`ErrorStarGiftOnchainSelfBuy`,STARGIFT_ONCHAIN_NOT_MINTED:`WalletCollectibleNotReady`,WALLET_UNAVAILABLE:`WalletUnavailable`,WALLET_CREATING:`ErrorWalletCreating`,WALLET_INSUFFICIENT_BALANCE:`WalletSendInsufficientFunds`,TRANSACTION_CREATION_FAILED:`ErrorTransactionCreation`},Jt={ADDRESS_STREET_LINE1_INVALID:{field:`streetLine1`,messageKey:{key:`PaymentIncorrectStreet`}},ADDRESS_STREET_LINE2_INVALID:{field:`streetLine2`,messageKey:{key:`PaymentIncorrectStreet`}},ADDRESS_CITY_INVALID:{field:`city`,messageKey:{key:`PaymentIncorrectCity`}},ADDRESS_COUNTRY_INVALID:{field:`countryIso2`,messageKey:{key:`PaymentIncorrectCountry`}},ADDRESS_POSTCODE_INVALID:{field:`postCode`,messageKey:{key:`PaymentIncorrectPostCode`}},ADDRESS_STATE_INVALID:{field:`state`,messageKey:{key:`PaymentIncorrectState`}},REQ_INFO_NAME_INVALID:{field:`fullName`,messageKey:{key:`PaymentIncorrectName`}},REQ_INFO_PHONE_INVALID:{field:`phone`,messageKey:{key:`PaymentIncorrectPhone`}},REQ_INFO_EMAIL_INVALID:{field:`email`,messageKey:{key:`PaymentIncorrectEmail`}}},Yt=new Set([`BOT_PRECHECKOUT_FAILED`,`PAYMENT_FAILED`]),Xt=new Set([406]);function Zt(e,t){let{message:n,isSlowMode:r,textParams:i}=t;if(r){let e=n.indexOf(` (caused by`);return e>0?n.substring(0,e):n}if(n===`MESSAGE_TOO_LONG_PLEASE_REMOVE_CHARACTERS`){let t=Number(i?.[`{EXTRA_CHARS_COUNT}`]??i?.EXTRA_CHARS_COUNT);return Number.isFinite(t)&&t>=0?e(`ErrorMessageTooLong`,{count:t},{pluralValue:t}):e(`ErrorMessageTooLongText`)}let a=Qt(n);return a?e(a):void 0}function Qt(e){return qt[e]}function $t(e){return Jt[e.message]}function en(e){return Yt.has(e.message)}function tn(e){return!(e.code&&Xt.has(e.code)||e.hasErrorKey&&!e.isSlowMode&&!qt[e.message]&&e.message!==`MESSAGE_TOO_LONG_PLEASE_REMOVE_CHARACTERS`)}var nn=1e3,rn=6e4,$=72;function an(t){let n=!!t&&i().auth.rememberMe,r=f(a),[s,l]=ae(()=>h()),u=t&&e(t),d=o(u,!n),p=c(()=>{l(h())},[],nn);v(()=>{if(!n||!r)return;let e=t.color?.type===`regular`?t.color.color:void 0;_(g,{userId:t.id,firstName:t.firstName,lastName:t.lastName,emojiStatusId:t.emojiStatus?.documentId,color:e,isPremium:t.isPremium,phone:t.phoneNumber}),p()},[n,t?.emojiStatus?.documentId,t?.firstName,t?.id,t?.lastName,t?.color,t?.isPremium,t?.phoneNumber,p,r]);let m=ge(async(e,t)=>{let n=await Ne(e,$,$),r=await y(n);if(t?.aborted)return;let i=document.createElement(`canvas`),a=i.getContext(`2d`);i.width=r.width,i.height=r.height,a.drawImage(r,0,0);let o=i.toDataURL(`image/png`);_(g,{avatarUri:o}),p()});return v(()=>{if(!d||!n||!r)return;let e=new AbortController;return m(d,e.signal),()=>{e.abort()}},[d,r,n]),_e(p,rn),v(()=>{function e(e){e.key?.startsWith(`account`)&&p()}return window.addEventListener(`storage`,e),()=>{window.removeEventListener(`storage`,e)}},[p]),v(()=>le(p),[p]),s}export{P as A,Ye as B,H as C,L as D,z as E,Ue as F,Ge as H,D as I,Je as L,st as M,et as N,ft as O,We as P,Xe as R,U as S,R as T,Ke as U,qe as V,He as W,Y as _,tn as a,q as b,It as c,Ft as d,Mt as f,Ot as g,wt as h,en as i,N as j,F as k,jt as l,Et as m,Zt as n,Wt as o,Tt as p,$t as r,Gt as s,an as t,Pt as u,X as v,ht as w,xt as x,St as y,Ve as z};
//# sourceMappingURL=useMultiaccountInfo-B0aZU4m4.js.map