'use client';

interface ModuleHeaderProps {
  num: string;
  title: string;
  desc?: string;
}

export function ModuleHeader({ num, title, desc }: ModuleHeaderProps) {
  return (
    <div className="flex items-start gap-3.5 mb-5 select-none">
      {/* Container 36x36px, radius 8px, bg #2A2110, border #805600, text #E9A91A */}
      <div className="flex items-center justify-center w-[36px] h-[36px] rounded-[8px] bg-[#2A2110] border border-[#805600] text-[#E9A91A] font-bold text-xs shrink-0 font-sans">
        {num}
      </div>
      <div className="min-w-0 flex-1">
        {/* Title: 15px, semi-bold (600), color #EBEBEE, leading 20px, font Inter */}
        <h3 className="text-[15px] font-semibold text-[#EBEBEE] leading-[20px] tracking-normal font-sans">
          {title}
        </h3>
        {/* Subtitle: 11px, regular (400), color #919196, font Inter */}
        {desc && (
          <p className="text-[11px] font-normal text-[#919196] mt-1 leading-relaxed font-sans">
            {desc}
          </p>
        )}
      </div>
    </div>
  );
}
