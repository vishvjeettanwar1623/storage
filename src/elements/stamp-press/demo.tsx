import StampPress from './StampPress';

const ITEMS = [
  {
    title: 'Design System Shipped',
    detail: 'Unified tokens, accessible components, and live documentation.',
  },
  {
    title: '60fps Shader Pipeline',
    detail: 'Zero-dependency WebGL effects running smoothly across devices.',
  },
];

export function StampPressDemo() {
  return (
    <div className="flex h-full w-full items-center justify-center overflow-y-auto bg-[#0e0d0c]">
      <StampPress heading="Achievements" items={ITEMS} seal="OK" />
    </div>
  );
}
