import { useState, useRef, useEffect } from "react";
import { cn } from "@/lib/utils";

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
  className?: string;
}

export default function Tabs({
  tabs,
  defaultActive,
  variant = "horizontal",
  onChange,
  className,
}: TabsProps) {
  const [active, setActive] = useState(defaultActive || tabs[0]?.key);
  const [indicatorWidth, setIndicatorWidth] = useState(0);
  const [indicatorLeft, setIndicatorLeft] = useState(0);
  const tabRefs = useRef<{ [key: string]: HTMLButtonElement | null }>({});

  const handleChange = (key: string) => {
    const tab = tabs.find((t) => t.key === key);
    if (tab?.disabled) return;
    setActive(key);
    onChange?.(key);
  };

  useEffect(() => {
    const activeButton = tabRefs.current[active];
    if (activeButton) {
      setIndicatorWidth(activeButton.offsetWidth);
      setIndicatorLeft(activeButton.offsetLeft);
    }
  }, [active, tabs]);

  if (variant === "horizontal") {
    return (
      <div className={cn("w-[420px] rounded-xl p-6", className)}>
        <div className="relative flex gap-8 border-b border-white-100">
          {tabs.map((tab) => (
            <button
              ref={(el) => {
                if (el) tabRefs.current[tab.key] = el;
              }}
              key={tab.key}
              onClick={() => handleChange(tab.key)}
              disabled={tab.disabled}
              className={cn(
                "pb-3 text-[14px] font-medium transition-all duration-200",
                tab.disabled
                  ? "text-white-300 cursor-not-allowed"
                  : active === tab.key
                    ? "text-primary-500"
                    : "text-white-400",
              )}
            >
              {tab.label}
            </button>
          ))}

          <span
            className="absolute bottom-0 h-[2px] bg-primary-500 transition-all duration-300"
            style={{
              width: `${indicatorWidth}px`,
              left: `${indicatorLeft}px`,
            }}
          />
        </div>
{/* 
        <div className="mt-6 text-[14px] text-white-500">
          Active: {active}
        </div> */}
      </div>
    );
  }

  return (
    <div className={cn("flex w-[260px] rounded-xl p-6 gap-4", className)}>
      <div className="flex flex-col gap-2 w-[120px]">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => handleChange(tab.key)}
            disabled={tab.disabled}
            className={cn(
              "relative text-left px-3 py-2 text-[14px] font-medium rounded-md transition-all duration-200",
              tab.disabled
                ? "text-white-300 cursor-not-allowed"
                : active === tab.key
                  ? "bg-white-100 text-primary-500"
                  : "text-white-400",
            )}
          >
            {tab.label}

            {active === tab.key && !tab.disabled && (
              <span className="absolute right-0 top-0 h-full w-[2px] bg-primary-500" />
            )}
          </button>
        ))}
      </div>

      <div className="w-[1px] bg-white-100" />

      <div className="flex-1 text-[14px] text-white-500">
        Active: {active}
      </div>
    </div>
  );
}