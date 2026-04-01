import React from "react";
import type { ReactNode } from "react";

export type TagVariant = "outline" | "soft" | "solid" | "disabled";

export interface TagProps {
  label: string;
  variant?: TagVariant;
  onRemove?: () => void;
  icon?: ReactNode;
  className?: string;
}

export default function Tag({
  label,
  variant = "outline",
  onRemove,
  icon,
  className = "",
}: TagProps) {
  // --- VARIANT STYLE ---
  const variantStyle: Record<TagVariant, string> = {
    outline:
      "bg-transparent text-primary-500 border border-primary-500",

    soft:
      "bg-primary-50 text-primary-500 border border-transparent",

    solid:
      "bg-primary-500 text-white border border-primary-500",

    disabled:
      "bg-white-200 text-white-400 border border-transparent cursor-not-allowed",
  };

  // --- CLOSE BUTTON STYLE ---
  const closeStyle: Record<TagVariant, string> = {
    outline:
      "border border-primary-500 text-primary-500 hover:bg-primary-50",

    soft:
      "border border-primary-400 text-primary-500 hover:bg-primary-100",

    solid:
      "border border-white text-white hover:bg-white/20",

    disabled:
      "border border-white-300 text-white-400 cursor-not-allowed",
  };

  return (
    <div
      className={`
        inline-flex items-center gap-2
        px-4 py-2 rounded-full
        text-sm font-medium
        transition-all
        ${variantStyle[variant]}
        ${className}
      `}
    >
      {/* Label */}
      <span>{label}</span>

      {/* Optional Icon */}
      {icon && <span>{icon}</span>}

      {/* Close Button */}
      {onRemove && variant !== "disabled" && (
        <button
          onClick={onRemove}
          className={`
            w-5 h-5 flex items-center justify-center
            rounded-full text-xs
            transition-all
            ${closeStyle[variant]}
          `}
        >
          ✕
        </button>
      )}
    </div>
  );
}