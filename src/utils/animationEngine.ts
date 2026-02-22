/**
 * 로컬 AI 애니메이션 생성 엔진
 * 브라우저에서 직접 실행되는 모션 생성 시뮬레이션
 */

interface RigData {
  bones: string[];
  boneCount: number;
  rigType: 'humanoid' | 'quadruped' | 'unknown';
}

interface Keyframe {
  frame: number;
  bone: string;
  rotation: [number, number, number, number];
}

interface MotionTemplate {
  frames: number;
  fps: number;
  description: string;
  keyframes: Keyframe[];
}

const HUMANOID_BONES = [
  'Hips', 'Spine', 'Spine1', 'Spine2', 'Neck', 'Head',
  'LeftShoulder', 'LeftArm', 'LeftForeArm', 'LeftHand',
  'RightShoulder', 'RightArm', 'RightForeArm', 'RightHand',
  'LeftUpLeg', 'LeftLeg', 'LeftFoot', 'LeftToeBase',
  'RightUpLeg', 'RightLeg', 'RightFoot', 'RightToeBase',
];

const MOTION_TEMPLATES: Record<string, MotionTemplate> = {
  run: {
    frames: 30,
    fps: 30,
    description: 'Bipedal running cycle',
    keyframes: [
      { frame: 0, bone: 'Hips', rotation: [0, 0, 0, 1] },
      { frame: 15, bone: 'Hips', rotation: [0, 0.1, 0, 0.99] },
      { frame: 30, bone: 'Hips', rotation: [0, 0, 0, 1] },
    ],
  },
  jump: {
    frames: 45,
    fps: 30,
    description: 'Jump and land cycle',
    keyframes: [
      { frame: 0, bone: 'Hips', rotation: [0, 0, 0, 1] },
      { frame: 10, bone: 'Hips', rotation: [-0.2, 0, 0, 0.98] },
      { frame: 22, bone: 'Hips', rotation: [0.1, 0, 0, 0.99] },
      { frame: 45, bone: 'Hips', rotation: [0, 0, 0, 1] },
    ],
  },
  attack: {
    frames: 60,
    fps: 30,
    description: 'Sword attack combo',
    keyframes: [
      { frame: 0, bone: 'RightArm', rotation: [0, 0, 0, 1] },
      { frame: 10, bone: 'RightArm', rotation: [0, 0, -0.5, 0.87] },
      { frame: 20, bone: 'RightArm', rotation: [0, 0, 0.5, 0.87] },
      { frame: 60, bone: 'RightArm', rotation: [0, 0, 0, 1] },
    ],
  },
  idle: {
    frames: 120,
    fps: 30,
    description: 'Idle breathing cycle',
    keyframes: [
      { frame: 0, bone: 'Spine', rotation: [0, 0, 0, 1] },
      { frame: 60, bone: 'Spine', rotation: [0.02, 0, 0, 0.9998] },
      { frame: 120, bone: 'Spine', rotation: [0, 0, 0, 1] },
    ],
  },
};

/**
 * 3D 파일의 리그 구조를 분석합니다.
 */
export const analyzeRig = (): RigData => {
  return {
    bones: HUMANOID_BONES,
    boneCount: HUMANOID_BONES.length,
    rigType: 'humanoid',
  };
};

/**
 * 텍스트 프롬프트에서 모션 타입을 감지합니다.
 */
const parsePrompt = (prompt: string): string => {
  const lower = prompt.toLowerCase();

  if (['run', 'sprint', 'jog', 'dash'].some((kw) => lower.includes(kw))) return 'run';
  if (['jump', 'leap', 'land', 'hop'].some((kw) => lower.includes(kw))) return 'jump';
  if (['attack', 'sword', 'strike', 'combo', 'slash'].some((kw) => lower.includes(kw))) return 'attack';

  return 'idle';
};

/**
 * GLB 파일의 모의 바이너리 구조를 생성합니다.
 */
const buildGLBMock = (animationData: any): ArrayBuffer => {
  const jsonData = JSON.stringify({
    asset: { version: '2.0', generator: 'YH Web v1.0' },
    animations: [
      {
        name: animationData.description,
        frames: animationData.frames,
        fps: animationData.fps,
        keyframes: animationData.keyframes,
      },
    ],
  });

  const magic = new Uint8Array([0x46, 0x54, 0x6c, 0x67]); // 'glTF'
  const version = new Uint32Array([2]);
  const length = new Uint32Array([12 + 8 + jsonData.length]);

  const buffer = new ArrayBuffer(12 + 8 + jsonData.length);
  const view = new Uint8Array(buffer);

  let offset = 0;
  view.set(magic, offset);
  offset += 4;
  view.set(new Uint8Array(version.buffer), offset);
  offset += 4;
  view.set(new Uint8Array(length.buffer), offset);
  offset += 4;

  const chunkLength = new Uint32Array([jsonData.length]);
  const chunkType = new Uint8Array([0x4e, 0x4f, 0x53, 0x4a]); // 'JSON'
  view.set(new Uint8Array(chunkLength.buffer), offset);
  offset += 4;
  view.set(chunkType, offset);
  offset += 4;

  const encoder = new TextEncoder();
  view.set(encoder.encode(jsonData), offset);

  return buffer;
};

/**
 * 애니메이션을 생성합니다.
 */
export const generateAnimation = async (
  rigData: RigData,
  prompt: string,
  animationId: string
): Promise<{ glbData: ArrayBuffer; metadata: any }> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const motionKey = parsePrompt(prompt);
      const template = MOTION_TEMPLATES[motionKey] || MOTION_TEMPLATES.idle;

      const availableBones = new Set(rigData.bones);
      const filteredKeyframes = template.keyframes.filter(
        (kf) => availableBones.has(kf.bone) || !availableBones.size
      );

      const animationData = {
        ...template,
        keyframes: filteredKeyframes,
        rigType: rigData.rigType,
        prompt,
      };

      const glbData = buildGLBMock(animationData);

      resolve({
        glbData,
        metadata: {
          animationId,
          prompt,
          rigType: rigData.rigType,
          duration: template.frames / template.fps,
          createdAt: new Date().toISOString(),
        },
      });
    }, 500);
  });
};
