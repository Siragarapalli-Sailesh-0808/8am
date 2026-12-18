import { CheckCircle2, type LucideIcon } from "lucide-react";

export default function FeatureCapabilityPreview({
  Icon,
  label,
  title,
  items,
}: {
  Icon: LucideIcon;
  label: string;
  title: string;
  items: string[];
}) {
  return (
    <div
      role="img"
      aria-label={`${title} interface preview`}
      className="relative mx-auto w-full max-w-[34rem]"
    >
      <div
        aria-hidden="true"
        className="absolute -inset-2 -rotate-2 rounded-[2rem] bg-[#F3C844]/25"
      />
      <div className="relative overflow-hidden rounded-[1.6rem] border border-[#E8E2D3] bg-white p-4 shadow-[0_20px_60px_rgba(34,34,34,0.10)] sm:p-6">
        <div className="flex items-center justify-between gap-3 border-b border-[#EEE8DC] pb-4">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF4D6] text-[#927000]">
              <Icon aria-hidden="true" className="h-5 w-5" />
            </span>
            <div>
              <p className="text-[9px] font-semibold tracking-[0.16em] text-[#927000]">
                8AM · {label}
              </p>
              <p className="mt-1 text-sm font-bold text-[#222222]">{title}</p>
            </div>
          </div>
          <span className="rounded-full bg-[#F5F7F1] px-3 py-1 text-[9px] font-semibold text-[#55724C]">
            Organized
          </span>
        </div>
        <div className="mt-4 space-y-2.5">
          {items.map((item, index) => (
            <div
              key={item}
              className="flex items-center gap-3 rounded-xl border border-[#EEE8DC] bg-[#FCFBF8] px-3 py-3"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#FFF4D6] text-[10px] font-semibold text-[#927000]">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="min-w-0 flex-1 text-xs font-medium text-[#403B32]">
                {item}
              </span>
              <CheckCircle2
                aria-hidden="true"
                className="h-4 w-4 shrink-0 text-[#927000]"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
