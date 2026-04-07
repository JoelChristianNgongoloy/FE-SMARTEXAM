import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import { cn } from "@/lib/utils";

export interface BadgeProps {
  readonly variant?: "primary" | "warning" | "danger" | "success" | "neutral";
  readonly appearance?: "solid" | "soft" | "outline";
  readonly size?: "sm" | "md";
  readonly text?: string;
  readonly children?: React.ReactNode;
  readonly icon?: IconDefinition;
  readonly className?: string;
}

const themeStyles = {
  primary: {
    solid: "bg-primary-500 text-white-00 border border-transparent",
    soft: "bg-primary-50 text-primary-500 border border-primary-100",
    outline: "bg-transparent text-primary-500 border border-primary-500",
  },
  warning: {
    solid: "bg-warning-500 text-black-900 border border-transparent",
    soft: "bg-warning-50 text-warning-700 border border-warning-100",
    outline: "bg-transparent text-warning-600 border border-warning-500",
  },
  danger: {
    solid: "bg-error-500 text-white-00 border border-transparent",
    soft: "bg-error-50 text-error-600 border border-error-100",
    outline: "bg-transparent text-error-500 border border-error-500",
  },
  success: {
    solid: "bg-success-500 text-white-00 border border-transparent",
    soft: "bg-success-50 text-success-600 border border-success-100",
    outline: "bg-transparent text-success-500 border border-success-500",
  },
  neutral: {
    solid: "bg-white-100 text-black-900 border border-transparent",
    soft: "bg-white-50 text-black-700 border border-white-200",
    outline: "bg-transparent text-black-900 border border-white-300",
  },
} as const;

const sizeStyles = {
  sm: "px-2 py-0.5 text-xs",
  md: "px-2.5 py-1 text-xs",
} as const;

export default function Badge({
  variant = "primary",
  appearance = "solid",
  size = "md",
  text,
  children,
  icon,
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full font-semibold transition-all",
        sizeStyles[size],
        themeStyles[variant][appearance],
        className
      )}
    >
      {icon && (
        <span className="icon icon-xs">
          <FontAwesomeIcon icon={icon} />
        </span>
      )}

      {/* support text ATAU children */}
      {text ?? children}
    </span>
  );
}