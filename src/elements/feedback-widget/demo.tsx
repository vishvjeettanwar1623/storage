import FeedbackWidget from './FeedbackWidget';

export function FeedbackWidgetDemo() {
  return (
    <div className="relative flex h-[440px] w-full items-center justify-center overflow-hidden rounded-xl border border-[#ededed]/[0.08] bg-[#141415] p-8">
      <div className="max-w-sm text-center">
        <h3 className="text-[18px] font-medium text-[#ededed]">Edge feedback drawer</h3>
        <p className="mt-2 text-[14px] leading-6 text-[#a1a1a6]">
          Click or drag the <span className="text-[#ededed]">Feedback</span> tab on
          the right edge to slide out the panel. Submissions use a local mock
          handler in this preview.
        </p>
      </div>

      <FeedbackWidget
        contained
        side="right"
        theme="dark"
        accent="#52a9ff"
        defaultOpen={false}
        onSubmit={async () => {
          await new Promise((resolve) => window.setTimeout(resolve, 600));
        }}
      />
    </div>
  );
}
