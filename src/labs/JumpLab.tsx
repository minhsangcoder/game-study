// Ô thử nghiệm nhảy: bật tắt coyote time, nhớ phím, nhảy cao thấp theo lực giữ và hiệu ứng "juice".
import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { IconBack, IconNext } from '../components/Icons';
import { useT } from '../lib/text';
import css from './Labs.module.css';
import Slider from './Slider';

const W = 500, H = 200, SIZE = 20, FLOOR = 160, SPEED = 170;
const COYOTE = 0.1, BUFFER = 0.12;
// Các đoạn đất [bắt đầu, kết thúc]; khoảng giữa là hố.
const GROUND: [number, number][] = [[0, 130], [205, 300], [385, W]];

interface Helpers { coyote: boolean; buffer: boolean; variable: boolean; juice: boolean }

export default function JumpLab() {
  const t = useT();
  const canvas = useRef<HTMLCanvasElement>(null);
  const keys = useRef({ left: false, right: false, jump: false, pressed: false });
  const [help, setHelp] = useState<Helpers>({ coyote: true, buffer: true, variable: true, juice: true });
  const [gravity, setGravity] = useState(1500), [power, setPower] = useState(470);
  const [falls, setFalls] = useState(0), [saves, setSaves] = useState(0);
  const cfg = useRef({ help, gravity, power });
  useEffect(() => { cfg.current = { help, gravity, power }; }, [help, gravity, power]);

  useEffect(() => {
    const cv = canvas.current!, g = cv.getContext('2d')!;
    const scale = Math.min(3, window.devicePixelRatio || 1) * 1.5;
    cv.width = W * scale; cv.height = H * scale;
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const p = { x: 40, y: FLOOR - SIZE, vy: 0, ground: true, air: 0, buf: 0, squash: 0, shake: 0 };
    let dust: { x: number; y: number; vx: number; vy: number; life: number }[] = [];
    let raf = 0, last = performance.now(), visible = true;

    function step(dt: number) {
      const { help: h, gravity: G, power: P } = cfg.current, k = keys.current;
      p.x = Math.max(0, Math.min(W - SIZE, p.x + ((k.right ? 1 : 0) - (k.left ? 1 : 0)) * SPEED * dt));
      p.air = p.ground ? 0 : p.air + dt;
      p.buf = k.pressed ? BUFFER : Math.max(0, p.buf - dt);
      const pressedNow = k.pressed; k.pressed = false;
      const late = !p.ground && h.coyote && p.air <= COYOTE && p.vy >= 0;     // vừa rời mép
      const early = p.ground && !pressedNow && h.buffer && p.buf > 0;          // bấm hơi sớm trước khi chạm đất
      if ((pressedNow && (p.ground || late)) || early) {
        if (late || early) setSaves(n => n + 1);
        p.vy = -P; p.ground = false; p.air = 1; p.buf = 0; p.squash = -0.3; puff(5);
      }
      if (h.variable && !k.jump && p.vy < -P * 0.45) p.vy = -P * 0.45;         // nhả sớm thì nhảy thấp
      const before = p.y + SIZE;
      p.vy += G * dt; p.y += p.vy * dt;
      const over = GROUND.some(([a, b]) => p.x + SIZE > a && p.x < b);
      if (over && p.vy >= 0 && before <= FLOOR + 1 && p.y + SIZE >= FLOOR) {
        if (!p.ground && p.vy > 200) { p.squash = 0.35; p.shake = 1; puff(8); }
        p.y = FLOOR - SIZE; p.vy = 0; p.ground = true;
      } else p.ground = false;
      if (p.y > H + 40) { setFalls(n => n + 1); Object.assign(p, { x: 40, y: 40, vy: 0, ground: false, air: 1, buf: 0 }); }
      p.squash *= Math.exp(-12 * dt); p.shake *= Math.exp(-14 * dt);
      dust = dust.filter(d => (d.life -= dt) > 0);
      for (const d of dust) { d.x += d.vx * dt; d.y += d.vy * dt; d.vy += 300 * dt; }
    }
    function puff(n: number) {
      if (cfg.current.help.juice && !calm) for (let i = 0; i < n; i++) dust.push({ x: p.x + SIZE / 2, y: FLOOR, vx: (Math.random() - 0.5) * 160, vy: -Math.random() * 90, life: 0.35 });
    }
    function draw() {
      const juice = cfg.current.help.juice && !calm;
      g.setTransform(scale, 0, 0, scale, 0, juice ? p.shake * 3 * scale : 0);
      g.clearRect(0, -10, W, H + 20);
      g.fillStyle = '#1a2a52'; for (let i = 0; i < 9; i++) g.fillRect((i * 97 + 30) % W, 20 + (i * 53) % 90, 6, 6);
      for (const [a, b] of GROUND) { g.fillStyle = '#2a9d99'; g.fillRect(a, FLOOR, b - a, 6); g.fillStyle = '#1a2a52'; g.fillRect(a, FLOOR + 6, b - a, H); }
      g.fillStyle = '#b9c0d4'; for (const d of dust) g.fillRect(d.x - 2, d.y - 2, 4, 4);
      const s = juice ? p.squash : 0, w = SIZE * (1 + s), h = SIZE * (1 - s);
      g.fillStyle = '#e8475f'; g.beginPath(); g.roundRect(p.x + SIZE / 2 - w / 2, p.y + SIZE - h, w, h, 6); g.fill();
      g.fillStyle = '#fff'; g.fillRect(p.x + 5, p.y + SIZE - h * 0.7, 4, 5); g.fillRect(p.x + 12, p.y + SIZE - h * 0.7, 4, 5);
    }
    // Bước cố định 1/120 giây để máy nhanh hay chậm đều nhảy như nhau.
    let acc = 0;
    function frame(now: number) {
      raf = requestAnimationFrame(frame);
      acc += Math.min(0.1, (now - last) / 1000); last = now;
      if (!visible) { acc = 0; return; }
      while (acc >= 1 / 120) { step(1 / 120); acc -= 1 / 120; }
      draw();
    }
    raf = requestAnimationFrame(frame);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }); io.observe(cv);
    const release = () => { Object.assign(keys.current, { left: false, right: false, jump: false }); };
    window.addEventListener('blur', release);
    return () => { cancelAnimationFrame(raf); io.disconnect(); window.removeEventListener('blur', release); };
  }, []);

  type Key = 'left' | 'right' | 'jump';
  const set = (k: Key, on: boolean) => { if (k === 'jump' && on && !keys.current.jump) keys.current.pressed = true; keys.current[k] = on; };
  const CODES: Record<string, Key> = { ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right', Space: 'jump', ArrowUp: 'jump', KeyW: 'jump' };
  const hold = (k: Key) => ({
    onPointerDown: (e: PointerEvent<HTMLButtonElement>) => { e.preventDefault(); e.currentTarget.setPointerCapture(e.pointerId); set(k, true); },
    onPointerUp: () => set(k, false), onPointerCancel: () => set(k, false), onContextMenu: (e: { preventDefault: () => void }) => e.preventDefault(),
  });
  const toggles: [keyof Helpers, string][] = [['coyote', t(['Nhảy trễ ở mép vẫn được', 'Coyote time'])], ['buffer', t(['Nhớ phím bấm sớm', 'Jump buffer'])], ['variable', t(['Giữ lâu nhảy cao', 'Variable height'])], ['juice', t(['Hiệu ứng juice', 'Juice'])]];
  return (
    <>
      <canvas ref={canvas} className={css.canvas} tabIndex={0} role="img" aria-label={t(['Sân nhảy có hai hố. Bấm vào rồi dùng phím mũi tên và phím cách.', 'A platform with two gaps. Focus it, then use arrow keys and space.'])}
        onKeyDown={e => { const k = CODES[e.code]; if (k) { e.preventDefault(); if (!e.repeat) set(k, true); } }} onKeyUp={e => { const k = CODES[e.code]; if (k) set(k, false); }} onBlur={() => { set('left', false); set('right', false); set('jump', false); }} />
      <div className={css.pad}>
        <button aria-label={t(['Sang trái', 'Left'])} {...hold('left')}><IconBack /></button>
        <button aria-label={t(['Sang phải', 'Right'])} {...hold('right')}><IconNext /></button>
        <button {...hold('jump')}>{t(['Nhảy', 'Jump'])}</button>
      </div>
      <div className={css.toggles}>{toggles.map(([k, label]) => <button key={k} aria-pressed={help[k]} onClick={() => setHelp({ ...help, [k]: !help[k] })}>{label}</button>)}</div>
      <div className={css.controls}>
        <Slider label={t(['Trọng lực', 'Gravity'])} value={gravity} min={700} max={2600} step={50} onChange={setGravity} />
        <Slider label={t(['Lực nhảy', 'Jump power'])} value={power} min={300} max={700} step={10} onChange={setPower} />
      </div>
      <div className={css.out}><div><b>{falls}</b>{t(['lần rơi hố', 'falls'])}</div><div><b>{saves}</b>{t(['lần được game “tha lỗi”', 'times the game forgave you'])}</div></div>
    </>
  );
}
