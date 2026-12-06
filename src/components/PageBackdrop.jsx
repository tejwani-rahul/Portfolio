import ShaderFlow from './ShaderFlow';

export default function PageBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[900px] overflow-hidden"
    >
      <div className="absolute inset-0 opacity-50 md:opacity-100">
        <ShaderFlow brightness={3} darkBrightness={2} iterations={10} flowSpeed={[0, 0.1]} idle />
      </div>
    </div>
  );
}
