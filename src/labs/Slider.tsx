// Thanh kéo có tên và giá trị đang chọn.
interface Props { label: string; value: number; min: number; max: number; step?: number; unit?: string; onChange: (v: number) => void }

export default function Slider({ label, value, min, max, step = 1, unit = '', onChange }: Props) {
  return (
    <label className="slider"><span>{label}<b>{value}{unit}</b></span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={e => onChange(Number(e.target.value))} />
    </label>
  );
}
