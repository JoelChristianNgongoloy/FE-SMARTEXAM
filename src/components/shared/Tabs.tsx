import React, { useState, useRef, useEffect } from "react";

interface TabItem {
  label: string;
  key: string;
  disabled?: boolean;
}

interface TabsProps {
  tabs: TabItem[];
  defaultActive?: string;
  variant?: "horizontal" | "vertical";
  onChange?: (key: string) => void;
}

export default function Tabs({
  tabs,
  defaultActive,
  variant = "horizontal",
  onChange,
}: TabsProps) {
  const [active, setActive] = useState(defaultActive || tabs[0]?.key);
  const [indicatorWidth, setIndicatorWidth] = useState(0);
  const [indicatorLeft, setIndicatorLeft] = useState(0);
  const tabRefs = useRef<{ [key: string]: HTMLButtonElement | null }>({});

  const handleChange = (key: string) => {
    const tab = tabs.find((t) => t.key === key);
    if (tab?.disabled) return; // Jangan ubah jika tab disabled
    setActive(key);
    onChange?.(key);
  };

  // Update indicator position and width based on active tab
  useEffect(() => {
    const activeButton = tabRefs.current[active];
    if (activeButton) {
      setIndicatorWidth(activeButton.offsetWidth);
      setIndicatorLeft(activeButton.offsetLeft);
    }
  }, [active, tabs]);

  /* =========================
     HORIZONTAL STYLE
  ========================= */
  if (variant === "horizontal") {
    return (
      <div className="w-[420px] border border-dashed border-purple-400 rounded-xl p-6">
        
        {/* Header */}
        <div className="relative flex gap-8 border-b border-[#E5E7EB]">
          {tabs.map((tab) => (
            <button
              ref={(el) => {
                if (el) tabRefs.current[tab.key] = el;
              }}
              key={tab.key}
              onClick={() => handleChange(tab.key)}
              disabled={tab.disabled}
              className={`pb-3 text-[14px] font-medium transition-all duration-200 ${
                tab.disabled
                  ? "text-[#D1D5DB] cursor-not-allowed"
                  : active === tab.key
                  ? "text-[#2563EB]"
                  : "text-[#9CA3AF]"
              }`}
            >
              {tab.label}
            </button>
          ))}

          {/* Indicator - Dynamic Width */}
          <span
            className="absolute bottom-0 h-[2px] bg-[#2563EB] transition-all duration-300"
            style={{
              width: `${indicatorWidth}px`,
              left: `${indicatorLeft}px`,
            }}
          />
        </div>

        {/* Content */}
        <div className="mt-6 text-[14px] text-[#6B7280]">
          Active: {active}
        </div>
      </div>
    );
  }

  /* =========================
     VERTICAL STYLE
  ========================= */
  return (
    <div className="flex w-[260px] border border-dashed border-purple-400 rounded-xl p-6 gap-4">
      
      {/* Sidebar */}
      <div className="flex flex-col gap-2 w-[120px]">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => handleChange(tab.key)}
            disabled={tab.disabled}
            className={`relative text-left px-3 py-2 text-[14px] font-medium rounded-md transition-all duration-200 ${
              tab.disabled
                ? "text-[#D1D5DB] cursor-not-allowed"
                : active === tab.key
                ? "bg-[#F3F4F6] text-[#2563EB]"
                : "text-[#9CA3AF]"
            }`}
          >
            {tab.label}

            {active === tab.key && !tab.disabled && (
              <span className="absolute right-0 top-0 h-full w-[2px] bg-[#2563EB]" />
            )}
          </button>
        ))}
      </div>

      {/* Divider */}
      <div className="w-[1px] bg-[#E5E7EB]" />

      {/* Content */}
      <div className="flex-1 text-[14px] text-[#6B7280]">
        Active: {active}
      </div>
    </div>
  );
}