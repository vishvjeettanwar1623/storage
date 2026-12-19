import { useRef, useState } from 'react';
import { PackageCheck, RotateCcw } from 'lucide-react';
import GiftBox, { type GiftBoxHandle } from './GiftBox';

export function GiftBoxDemo() {
  const giftRef = useRef<GiftBoxHandle>(null);
  const [opened, setOpened] = useState(false);

  const handleReset = () => {
    setOpened(false);
    giftRef.current?.reset();
  };

  return (
    <div className="relative h-[420px] w-full">
      <GiftBox
        ref={giftRef}
        theme="dark"
        size={310}
        boxColor="#262629"
        ribbonColor="#d97742"
        onOpen={() => setOpened(true)}
      >
        <div className="flex flex-col items-center justify-center rounded-xl border border-[#ededed]/[0.12] bg-[#19191b] px-8 py-6 text-center">
          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg border border-[#ededed]/[0.1] bg-[#232325] text-[#ededed]">
            <PackageCheck className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
          </div>
          <h3 className="text-[18px] font-medium text-[#ededed]">Edition unlocked</h3>
          <p className="mt-1 max-w-[240px] text-[13px] leading-5 text-[#a1a1a6]">
            Pass any custom React node as children to reveal it when the lid lifts.
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="btn-secondary mt-5 inline-flex h-8 items-center gap-2 rounded-lg px-3 text-[12px] font-medium"
          >
            <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
            Reset box
          </button>
        </div>
      </GiftBox>

      {!opened && (
        <div className="pointer-events-none absolute right-0 bottom-2 left-0 text-center font-mono text-[12px] text-[#85858b]">
          Click the box to open
        </div>
      )}
    </div>
  );
}
