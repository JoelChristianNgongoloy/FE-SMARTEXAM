import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import { cn } from "@/lib/utils";

interface BadgeProps {
  background: string;
  textColor: string;
  border: string;
  text: string;
  icon?: IconDefinition;
  className?: string;
}

function Badge({ background, textColor, border, text, icon, className }: BadgeProps) {
  return (
    <span className={cn("inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border", background, textColor, border, className)}>
      {icon ? <FontAwesomeIcon icon={icon} /> : null}
      {text}
    </span>
  );
}

export default Badge;