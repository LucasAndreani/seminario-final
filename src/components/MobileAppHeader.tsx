export default function MobileAppHeader() {
  return (
    <div className="flex w-full items-center justify-between border-b border-solid border-[#e2e8f0] bg-[#ffffff] px-4 py-3.5 gap-3">
      <div className="flex items-center gap-2.5">
        <div className="flex h-10 w-10 flex-none items-center justify-center rounded-[8px] bg-[#3b82f6]" />
        <div className="flex flex-col items-start">
          <span className="font-['Inter'] text-[16px] font-[700] leading-[20px] text-[#1e293b]">
            GymMaximum
          </span>
          <span className="font-['Inter'] text-[11px] font-[500] leading-[14px] text-[#64748b]">
            Panel de gestión
          </span>
        </div>
      </div>
      <div className="flex h-9 w-9 flex-none items-center justify-center rounded-[9999px] bg-[#334155]">
        <span className="font-['Inter'] text-[13px] font-[600] leading-[18px] text-[#ffffff]">
          LA
        </span>
      </div>
    </div>
  );
}
