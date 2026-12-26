// Сынақ B: нағыз 3D (three.js) — өз кейіпкеріміз Тәуекел атта, киіз үй, айналмалы камера
import React, {useMemo} from 'react';
import {ThreeCanvas} from '@remotion/three';
import {useCurrentFrame, useVideoConfig, AbsoluteFill} from 'remotion';
import * as THREE from 'three';

const W = 1920, H = 1080;
const tex = (w: number, h: number, draw: (c: CanvasRenderingContext2D) => void, rep: [number, number] = [1, 1]) => {
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h; draw(cv.getContext('2d')!);
  const t = new THREE.CanvasTexture(cv); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...rep); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };
const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

// ою-өрнек (қошқармүйіз) текстурасы
const oyu = (bg: string, fg: string, w = 256, h = 64) => (c: CanvasRenderingContext2D) => { c.fillStyle = bg; c.fillRect(0, 0, w, h); c.strokeStyle = fg; c.lineWidth = 6; c.lineCap = 'round';
  for (let x = 0; x < w; x += 64) { c.beginPath(); c.moveTo(x + 32, h - 10); c.lineTo(x + 32, h / 2); c.bezierCurveTo(x + 32, 8, x + 6, 8, x + 10, h / 2 - 2); c.moveTo(x + 32, h / 2); c.bezierCurveTo(x + 32, 8, x + 58, 8, x + 54, h / 2 - 2); c.stroke(); } };

const M = (color: string, o: Partial<THREE.MeshStandardMaterialParameters> = {}) => <meshStandardMaterial color={color} roughness={0.75} metalness={0} {...o} />;

const Eye: React.FC<{x: number; blink: number}> = ({x, blink}) => <group position={[x, 0.05, 0.4]}>
  <mesh scale={[1, Math.max(0.08, 1 - blink), 0.55]}><sphereGeometry args={[0.12, 24, 16]} />{M('#FBFBF7', {roughness: 0.3})}</mesh>
  <mesh position={[0, 0, 0.045]} scale={[1, Math.max(0.05, 1 - blink), 0.5]}><sphereGeometry args={[0.075, 20, 12]} />{M('#4A2E1A', {roughness: 0.2})}</mesh>
  <mesh position={[0, 0, 0.065]} scale={[1, Math.max(0.05, 1 - blink), 0.4]}><sphereGeometry args={[0.04, 16, 10]} />{M('#0C0806', {roughness: 0.1})}</mesh>
  <mesh position={[0.025, 0.03, 0.075]}><sphereGeometry args={[0.016, 8, 6]} /><meshBasicMaterial color="#ffffff" /></mesh>
</group>;

// Тәуекел: стильдендірілген (бас ≈1:4.5 дене), дулыға, сауыт, шапан
const Hero: React.FC<{f: number; armor: THREE.Texture; trim: THREE.Texture}> = ({f, armor, trim}) => {
  const blink = (f % 95) > 90 ? 1 : 0; const talk = Math.max(0, Math.sin(f * 0.6)) * 0.5 * (f > 40 && f < 120 ? 1 : 0);
  const SK = '#D9A57E';
  return <group>
    {/* бас */}
    <group position={[0, 1.83, 0.05]} scale={0.74} rotation={[0.05, Math.sin(f * 0.03) * 0.25, 0]}>
      <mesh castShadow><sphereGeometry args={[0.5, 40, 32]} />{M(SK, {roughness: 0.6})}</mesh>
      <mesh position={[0, -0.18, 0.08]} scale={[0.88, 0.7, 0.9]}><sphereGeometry args={[0.5, 32, 24]} />{M(SK, {roughness: 0.6})}</mesh>
      <Eye x={-0.17} blink={blink} /><Eye x={0.17} blink={blink} />
      {/* қас */}
      {[-1, 1].map((s) => <mesh key={s} position={[s * 0.18, 0.22, 0.44]} rotation={[0, 0, s * -0.18]}><boxGeometry args={[0.2, 0.045, 0.05]} />{M('#2A1A10')}</mesh>)}
      <mesh position={[0, -0.08, 0.5]} scale={[0.8, 1, 1]}><sphereGeometry args={[0.07, 16, 12]} />{M('#C98F6A')}</mesh>
      {/* ауыз */}
      <mesh position={[0, -0.27, 0.43]} scale={[1, 0.25 + talk, 0.4]}><sphereGeometry args={[0.09, 16, 10]} />{M('#5A2420')}</mesh>
      {/* мұрт */}
      <mesh position={[0, -0.19, 0.47]} rotation={[0, 0, Math.PI / 2]} scale={[0.5, 1.6, 0.6]}><capsuleGeometry args={[0.03, 0.1, 6, 10]} />{M('#1E140C')}</mesh>
      {/* құлақ */}
      {[-1, 1].map((s) => <mesh key={s} position={[s * 0.49, 0, 0]} scale={[0.4, 0.8, 0.6]}><sphereGeometry args={[0.13, 16, 12]} />{M(SK)}</mesh>)}
      {/* дулыға: шошақ, алтын жиек, айдар */}
      <mesh position={[0, 0.2, -0.02]} castShadow><sphereGeometry args={[0.54, 40, 24, 0, Math.PI * 2, 0, Math.PI / 2.1]} />{M('#AEB4BA', {metalness: 0.85, roughness: 0.3})}</mesh>
      <mesh position={[0, 0.75, -0.02]} castShadow><coneGeometry args={[0.16, 0.5, 24]} />{M('#AEB4BA', {metalness: 0.85, roughness: 0.3})}</mesh>
      <mesh position={[0, 0.24, -0.02]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.535, 0.045, 12, 48]} />{M('#D9A93A', {metalness: 0.9, roughness: 0.25})}</mesh>
      <mesh position={[0, 1.05, -0.05]} rotation={[0.3 + Math.sin(f * 0.15) * 0.08, 0, 0]}><coneGeometry args={[0.07, 0.35, 10]} />{M('#B8302A')}</mesh>
      {/* қарақұс-торлы құлаққап (кольчуга) */}
      <mesh position={[0, -0.05, -0.12]} scale={[1.08, 1, 1]}><cylinderGeometry args={[0.5, 0.56, 0.55, 32, 1, true, Math.PI * 0.62, Math.PI * 1.76]} /><meshStandardMaterial map={armor} metalness={0.7} roughness={0.4} side={THREE.DoubleSide} /></mesh>
    </group>
    {/* мойын, дене */}
    <mesh position={[0, 1.42, 0]}><cylinderGeometry args={[0.16, 0.2, 0.25, 16]} />{M(SK)}</mesh>
    <mesh position={[0, 0.95, 0]} castShadow><cylinderGeometry args={[0.42, 0.36, 0.85, 32]} /><meshStandardMaterial map={armor} metalness={0.65} roughness={0.45} /></mesh>
    <mesh position={[0, 1.32, 0]} castShadow><sphereGeometry args={[0.44, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} /><meshStandardMaterial color="#2A4A7A" roughness={0.7} /></mesh>
    {/* шапан етегі */}
    <mesh position={[0, 0.45, 0]} castShadow><cylinderGeometry args={[0.4, 0.62, 0.45, 32, 1, true]} /><meshStandardMaterial color="#2A4A7A" side={THREE.DoubleSide} roughness={0.8} /></mesh>
    <mesh position={[0, 0.24, 0]}><cylinderGeometry args={[0.625, 0.63, 0.08, 32, 1, true]} /><meshStandardMaterial map={trim} side={THREE.DoubleSide} /></mesh>
    {/* белдік */}
    <mesh position={[0, 0.66, 0]}><cylinderGeometry args={[0.39, 0.39, 0.1, 32]} />{M('#4A2A16')}</mesh>
    <mesh position={[0, 0.66, 0.39]}><boxGeometry args={[0.14, 0.12, 0.04]} />{M('#D9A93A', {metalness: 0.9, roughness: 0.3})}</mesh>
    {/* қолдар: тізгін ұстаған */}
    {[-1, 1].map((s) => <group key={s} position={[s * 0.46, 1.25, 0]} rotation={[-0.9, 0, s * 0.25]}>
      <mesh position={[0, -0.28, 0]} castShadow><capsuleGeometry args={[0.12, 0.38, 8, 16]} /><meshStandardMaterial color="#2A4A7A" /></mesh>
      <group position={[0, -0.55, 0]} rotation={[0.9, 0, 0]}><mesh position={[0, -0.22, 0]}><capsuleGeometry args={[0.1, 0.3, 8, 16]} /><meshStandardMaterial map={armor} metalness={0.6} roughness={0.4} /></mesh>
        <mesh position={[0, -0.47, 0]}><sphereGeometry args={[0.11, 16, 12]} />{M(SK)}</mesh></group>
    </group>)}
    {/* аяқтар (ер үстінде) */}
    {[-1, 1].map((s) => <group key={s} position={[s * 0.3, 0.32, 0.1]} rotation={[-0.95, 0, s * 0.42]}>
      <mesh position={[0, -0.3, 0]} castShadow><capsuleGeometry args={[0.15, 0.4, 8, 16]} />{M('#3A2A1E')}</mesh>
      <group position={[0, -0.6, 0]} rotation={[1.0, 0, -s * 0.3]}><mesh position={[0, -0.3, 0]} castShadow><capsuleGeometry args={[0.13, 0.4, 8, 16]} />{M('#1A1410', {roughness: 0.5})}</mesh></group>
    </group>)}
    {/* қорамсақ, садақ */}
    <group position={[0.35, 0.9, -0.42]} rotation={[0.2, 0, -0.35]}><mesh><cylinderGeometry args={[0.1, 0.08, 0.7, 12]} />{M('#7A3A1E')}</mesh>
      {[0, 1, 2, 3].map((i) => <mesh key={i} position={[(i - 1.5) * 0.04, 0.45, 0]}><cylinderGeometry args={[0.01, 0.01, 0.3, 4]} />{M('#C8B080')}</mesh>)}</group>
  </group>;
};

// ат: денесі, мойны, басы, жалы, 4 аяқ (жүріс циклі), құйрық, ер-тоқым
const Horse: React.FC<{f: number; coat: string; trim: THREE.Texture; gait: number}> = ({f, coat, trim, gait}) => {
  const ph = f * 0.18 * gait; const C = coat;
  const leg = (x: number, z: number, o: number, k: number) => { const a = Math.sin(ph + o) * 0.45 * gait, b = Math.max(0, Math.sin(ph + o + 1.2)) * 0.9 * gait;
    return <group position={[x, 1.25, z]} rotation={[a, 0, 0]}>
      <mesh position={[0, -0.33, 0]} castShadow><cylinderGeometry args={[0.16 * k, 0.09, 0.75, 14]} />{M(C)}</mesh>
      <group position={[0, -0.7, 0]} rotation={[-b, 0, 0]}><mesh position={[0, -0.3, 0]} castShadow><cylinderGeometry args={[0.07, 0.06, 0.6, 10]} />{M(C)}</mesh>
        <mesh position={[0, -0.58, 0.03]}><cylinderGeometry args={[0.08, 0.1, 0.12, 12]} />{M('#2A2420')}</mesh></group></group>; };
  const bob = Math.sin(ph * 2) * 0.03 * gait;
  return <group position={[0, bob, 0]}>
    <mesh position={[0, 1.55, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[1, 1, 0.92]} castShadow><capsuleGeometry args={[0.48, 1.3, 16, 32]} />{M(C, {roughness: 0.55})}</mesh>
    {/* кеуде, сауыр */}
    <mesh position={[0, 1.6, 0.62]} scale={[0.95, 1.05, 1]} castShadow><sphereGeometry args={[0.5, 32, 24]} />{M(C, {roughness: 0.55})}</mesh>
    <mesh position={[0, 1.62, -0.7]} scale={[1.02, 1.0, 1.05]} castShadow><sphereGeometry args={[0.52, 32, 24]} />{M(C, {roughness: 0.55})}</mesh>
    {/* мойын + бас */}
    <group position={[0, 1.8, 0.95]} rotation={[0.55 + Math.sin(ph) * 0.05 * gait, 0, 0]}>
      <mesh position={[0, 0.42, 0]} castShadow><cylinderGeometry args={[0.2, 0.36, 0.95, 24]} />{M(C, {roughness: 0.55})}</mesh>
      <group position={[0, 0.88, 0.02]} rotation={[1.65, 0, 0]}>
        <mesh position={[0, 0.28, 0]} castShadow><cylinderGeometry args={[0.13, 0.21, 0.62, 20]} />{M(C, {roughness: 0.55})}</mesh>
        <mesh position={[0, 0.0, 0]} castShadow><sphereGeometry args={[0.22, 20, 16]} />{M(C, {roughness: 0.55})}</mesh>
        <mesh position={[0, 0.6, 0]} scale={[1, 0.7, 1]}><sphereGeometry args={[0.14, 20, 14]} />{M('#4A3A34')}</mesh>
        {[-1, 1].map((s) => <mesh key={s} position={[s * 0.16, 0.05, 0.08]}><sphereGeometry args={[0.045, 12, 8]} />{M('#0E0A08', {roughness: 0.1})}</mesh>)}
        {[-1, 1].map((s) => <mesh key={'e' + s} position={[s * 0.1, -0.12, -0.17]} rotation={[-2.0, 0, s * 0.25]}><coneGeometry args={[0.055, 0.22, 8]} />{M(C)}</mesh>)}
        <mesh position={[0, 0.25, 0.14]}><boxGeometry args={[0.3, 0.03, 0.03]} />{M('#3A2010')}</mesh>
      </group>
      {/* жал */}
      {Array.from({length: 10}).map((_, i) => <mesh key={i} position={[0, -0.05 + i * 0.1, -0.22 + i * 0.012]} rotation={[-0.3 + Math.sin(f * 0.2 + i) * 0.1, 0, 0]}><boxGeometry args={[0.07, 0.16, 0.16]} />{M('#1A1210')}</mesh>)}
    </group>
    {leg(-0.25, 0.75, 0, 1)}{leg(0.25, 0.75, Math.PI, 1)}{leg(-0.25, -0.75, Math.PI * 0.5, 1.15)}{leg(0.25, -0.75, Math.PI * 1.5, 1.15)}
    {/* құйрық */}
    <group position={[0, 1.7, -1.1]} rotation={[-2.5 + Math.sin(f * 0.15) * 0.15, Math.sin(f * 0.1) * 0.2, 0]}><mesh position={[0, 0.4, 0]}><coneGeometry args={[0.14, 0.9, 10]} />{M('#1A1210')}</mesh></group>
    {/* тоқым + ер */}
    <mesh position={[0, 2.02, 0]} scale={[1.1, 0.12, 0.9]}><sphereGeometry args={[0.55, 24, 12]} /><meshStandardMaterial map={trim} /></mesh>
    <mesh position={[0, 2.12, 0]} scale={[0.7, 0.25, 0.75]}><sphereGeometry args={[0.45, 24, 12]} />{M('#5A2E16', {roughness: 0.5})}</mesh>
  </group>;
};

const Yurt: React.FC<{felt: THREE.Texture; band: THREE.Texture}> = ({felt, band}) => <group>
  <mesh position={[0, 1.1, 0]} castShadow receiveShadow><cylinderGeometry args={[3, 3, 2.2, 48]} /><meshStandardMaterial map={felt} roughness={0.95} /></mesh>
  <mesh position={[0, 1.85, 0]}><cylinderGeometry args={[3.02, 3.02, 0.35, 48, 1, true]} /><meshStandardMaterial map={band} side={THREE.DoubleSide} /></mesh>
  <mesh position={[0, 2.2, 0]} castShadow scale={[1, 0.55, 1]}><sphereGeometry args={[3.05, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2]} /><meshStandardMaterial map={felt} roughness={0.95} /></mesh>
  <mesh position={[0, 3.85, 0]}><cylinderGeometry args={[0.6, 0.65, 0.12, 24]} />{M('#7A5030')}</mesh>
  <mesh position={[0, 0.85, 3.0]}><boxGeometry args={[1.0, 1.7, 0.12]} />{M('#B8302A', {roughness: 0.6})}</mesh>
  <mesh position={[0, 0.85, 3.07]}><boxGeometry args={[0.7, 1.3, 0.02]} /><meshStandardMaterial map={band} /></mesh>
</group>;

export const Lab22B: React.FC = () => { const f = useCurrentFrame(); const {durationInFrames} = useVideoConfig();
  const T = useMemo(() => ({
    armor: tex(64, 64, (c) => { c.fillStyle = '#6A7078'; c.fillRect(0, 0, 64, 64); c.strokeStyle = '#B8C0C8'; c.lineWidth = 2; for (let y = 0; y < 64; y += 8) for (let x = (y / 8) % 2 * 4; x < 64; x += 8) { c.beginPath(); c.arc(x, y, 3.2, 0, Math.PI * 2); c.stroke(); } }, [4, 4]),
    trim: tex(256, 64, oyu('#8A1E24', '#E2B84A'), [4, 1]),
    band: tex(256, 64, oyu('#B8302A', '#F2E2B4'), [10, 1]),
    felt: tex(256, 256, (c) => { c.fillStyle = '#EDE6D6'; c.fillRect(0, 0, 256, 256); for (let i = 0; i < 1800; i++) { c.fillStyle = `rgba(${150 + rnd(i) * 60},${140 + rnd(i + 1) * 50},${120 + rnd(i + 2) * 40},0.12)`; c.fillRect(rnd(i + 3) * 256, rnd(i + 4) * 256, 3, 3); } }, [6, 2]),
    ground: tex(512, 512, (c) => { c.fillStyle = '#B9A45E'; c.fillRect(0, 0, 512, 512); for (let i = 0; i < 9000; i++) { const g = rnd(i); c.fillStyle = g > 0.5 ? `rgba(120,130,60,0.25)` : `rgba(210,180,110,0.25)`; c.fillRect(rnd(i + 7) * 512, rnd(i + 9) * 512, 2 + g * 5, 2 + g * 5); } }, [40, 40]),
  }), []);
  const k = f / durationInFrames; const ang = 0.5 + k * 1.3; const R = 9.5 - k * 2.5;
  const cam = new THREE.Vector3(Math.sin(ang) * R, 2.4 + k * 0.4, Math.cos(ang) * R);
  return <AbsoluteFill style={{background: 'linear-gradient(#5FA8DA, #CFE6F0 60%, #E8DDBE)'}}>
    <ThreeCanvas width={W} height={H} shadows camera={{fov: 38, position: cam.toArray() as any, near: 0.1, far: 400}} onCreated={({camera}) => camera.lookAt(0, 2, 0)}>
      <CamLook cam={cam} />
      <fog attach="fog" args={['#D8E4E6', 25, 140]} />
      <hemisphereLight args={['#CFE6FF', '#8A7A4A', 0.9]} />
      <directionalLight position={[12, 18, 8]} intensity={2.2} color="#FFF2D8" castShadow shadow-mapSize={[2048, 2048]} shadow-camera-left={-12} shadow-camera-right={12} shadow-camera-top={12} shadow-camera-bottom={-12} />
      <directionalLight position={[-10, 6, -10]} intensity={0.6} color="#9FC4FF" />
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[400, 400]} /><meshStandardMaterial map={T.ground} roughness={1} /></mesh>
      {Array.from({length: 7}).map((_, i) => <mesh key={i} position={[-90 + i * 30, -8, -110 - rnd(i) * 30]} scale={[1.4, 0.55, 1]}><sphereGeometry args={[30 + rnd(i + 1) * 14, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2]} /><meshStandardMaterial color="#8C9AAE" roughness={1} /></mesh>)}
      {[].map((_, i) => <mesh key={'s' + i} position={[-90 + i * 30, 18 + rnd(i + 2) * 10, -110 - rnd(i) * 30]}><coneGeometry args={[8, 10, 6]} />{M('#F4F6F8', {roughness: 1})}</mesh>)}
      {Array.from({length: 160}).map((_, i) => { const a = rnd(i) * Math.PI * 2, r = 2.5 + rnd(i + 50) * 30; return <mesh key={'g' + i} position={[Math.cos(a) * r, 0.12, Math.sin(a) * r]}><coneGeometry args={[0.12, 0.35 + rnd(i + 3) * 0.3, 5]} />{M(rnd(i + 9) > 0.5 ? '#7A8A3A' : '#A89A50')}</mesh>; })}
      <group position={[-4.5, 0, -6]} rotation={[0, 0.5, 0]}><Yurt felt={T.felt} band={T.band} /></group>
      <group position={[6, 0, -11]} rotation={[0, -0.3, 0]} scale={0.85}><Yurt felt={T.felt} band={T.band} /></group>
      <group rotation={[0, 0.2, 0]}><Horse f={f} coat="#E4E0D8" trim={T.trim} gait={0.6} /><group position={[0, 1.82, -0.05]} scale={0.95}><Hero f={f} armor={T.armor} trim={T.trim} /></group></group>
      <group position={[4.6, 0, -4.2]} rotation={[0, -0.6, 0]} scale={0.95}><Horse f={f + 20} coat="#6A3A1E" trim={T.trim} gait={0} /></group>
    </ThreeCanvas>
  </AbsoluteFill>; };
const CamLook: React.FC<{cam: THREE.Vector3}> = ({cam}) => { const {useThree} = require('@react-three/fiber'); const c = useThree((s: any) => s.camera); c.position.copy(cam); c.lookAt(0, 2.2, 0); c.updateProjectionMatrix(); return null; };
