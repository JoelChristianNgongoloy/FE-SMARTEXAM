import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

function Badge(badge: { background: string; textColor: string; border: string; text: string; icon: any }) {
  return (
    <span className={"inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border" + badge.background + badge.textColor + badge.border}>
      <FontAwesomeIcon icon={badge.icon} /> 
      {badge.text}
    </span>
  );
}

export default Badge;