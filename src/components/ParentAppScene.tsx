import { Bell, Bus, CircleCheck } from "lucide-react";

export default function ParentAppScene() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#F5F1E8]">
      <div className="absolute -left-10 -top-16 h-48 w-48 rounded-full bg-[#F3C844]/30 blur-2xl" />
      <div className="absolute bottom-0 h-1/3 w-full bg-[#EAE0C7]" />
      <div className="absolute left-[8%] top-[14%] z-0 hidden w-[34%] rounded-2xl border border-white bg-white/80 p-4 text-left shadow-lg transition-[transform,box-shadow] duration-300 hover:z-30 hover:scale-[1.03] hover:shadow-2xl sm:block">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F3C844]/35 text-[#927000]">
          <Bell aria-hidden="true" className="h-4 w-4" />
        </span>
        <span className="mt-3 block text-[10px] font-semibold text-[#222222]">
          School update
        </span>
        <span className="mt-1 block text-[9px] leading-relaxed text-[#746A55]">
          Your child arrived safely this morning.
        </span>
      </div>
      <div className="absolute left-1/2 top-1/2 z-10 h-full w-[42%] min-w-[145px] max-w-[190px] -translate-x-1/2 -translate-y-1/2 rounded-[2rem] border-[6px] border-[#302D29] bg-white p-2 shadow-2xl">
        <div className="h-full overflow-hidden rounded-[1.4rem] bg-[#FBF8F1]">
          <div className="flex items-center justify-between bg-white px-3 py-3">
            <span className="text-xs font-bold text-[#222222]">8am</span>
            <span className="h-2 w-2 rounded-full bg-[#E0B100]" />
          </div>
          <div className="p-3">
            <p className="text-[9px] text-[#746A55]">Good morning</p>
            <p className="mt-1 text-xs font-bold text-[#222222]">
              Your school updates
            </p>
            <div className="mt-3 rounded-xl bg-[#F3C844] p-3">
              <div className="flex items-center justify-between">
                <span className="text-[9px] font-semibold text-[#222222]">
                  Today&apos;s attendance
                </span>
                <CircleCheck
                  aria-hidden="true"
                  className="h-4 w-4 text-[#222222]"
                />
              </div>
              <p className="mt-2 text-[9px] text-[#3F3A31]">
                Present · Checked in at 8:12
              </p>
            </div>
            <div className="mt-2 rounded-xl border border-[#E8E2D3] bg-white p-3">
              <p className="text-[9px] font-semibold text-[#222222]">
                Latest announcement
              </p>
              <p className="mt-1 text-[8px] leading-relaxed text-[#746A55]">
                Parent-teacher meeting this Friday.
              </p>
            </div>
            <div className="mt-2 flex items-center gap-2 rounded-xl border border-[#E8E2D3] bg-white p-2">
              <Bus aria-hidden="true" className="h-4 w-4 text-[#927000]" />
              <span className="text-[8px] text-[#57534E]">
                Bus is on its way
              </span>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bottom-[13%] right-[8%] z-20 hidden rounded-xl border border-white/80 bg-white/80 px-3 py-2 shadow-lg sm:block">
        <p className="text-[9px] font-semibold text-[#222222]">
          Always in the loop
        </p>
        <p className="mt-1 text-[8px] text-[#746A55]">
          Updates when they matter
        </p>
      </div>
    </div>
  );
}
