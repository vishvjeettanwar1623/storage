import ScrollUnroll from './ScrollUnroll';

const ENTRIES = [
  {
    when: 'CHAPTER 01',
    title: 'Sketching the concept',
    text: 'Every interaction starts with a physical metaphor — paper, ink, wood, and light.',
  },
  {
    when: 'CHAPTER 02',
    title: 'Building the mechanics',
    text: 'Scroll-linked clipping and damped interpolation give the roll believable weight.',
  },
  {
    when: 'CHAPTER 03',
    title: 'Tuning the details',
    text: 'Blur-in typography and shrinking rod thickness finish the tactile illusion.',
  },
  {
    when: 'CHAPTER 04',
    title: 'Ready to ship',
    text: 'Zero external dependencies and automatic reduced-motion fallback built in.',
  },
];

export function ScrollUnrollDemo() {
  return (
    <div className="relative h-full w-full overflow-y-auto bg-[#0e0d0c]">
      <ScrollUnroll title="Scroll to unroll" entries={ENTRIES} />
    </div>
  );
}
