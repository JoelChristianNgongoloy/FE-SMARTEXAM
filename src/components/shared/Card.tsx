import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faXmark } from "@fortawesome/free-solid-svg-icons";
import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import { cn } from "@/lib/utils";
import TextClamp from "@/components/shared/TextClamp";

export interface CardProps {
  readonly icon: IconDefinition;
  readonly title: string;
  readonly description: string;
  readonly labelIcon: IconDefinition;
  readonly label: string;
  readonly subtitle: string;
  readonly text: string;
  readonly cancelText: string;
  readonly submitText: string;
  readonly onClose?: () => void;
  readonly onCancel?: () => void;
  readonly onSubmit?: () => void;
  readonly className?: string;
}

function Card({ icon, title, description, labelIcon, label, subtitle, text, cancelText, submitText, onClose, onCancel, onSubmit, className }: CardProps) {
    return (
        <div className={cn("w-fit max-w-md bg-white-00 rounded-2xl shadow-lg overflow-hidden animate-fadeIn", className)} id="card">
            <div className="flex justify-between items-start p-4 border-b gap-3">
                <div className="flex gap-3 flex-1">
                    <div className="w-8 h-8 rounded-full bg-primary-100 text-primary-600 flex items-center justify-center font-bold shrink-0">
                        <FontAwesomeIcon icon={icon} />
                    </div>
                    <div>
                        <div className="font-semibold text-sm break-words">{title}</div>
                        <div className="text-xs text-white-500 break-words">{description}</div>
                    </div>
                </div>
                <button
                    onClick={onClose}
                    className="text-white-400 hover:text-black-600 shrink-0"
                    aria-label="Close"
                >
                    <FontAwesomeIcon icon={faXmark} />
                </button>
            </div>

            <div className="p-4">
                <div className="w-20 h-20 rounded-full bg-white-200 mb-3"></div>

                <div className="inline-block bg-primary-100 text-primary-600 text-xs px-3 py-1 rounded-full mb-3">
                    <FontAwesomeIcon icon={labelIcon} /> {label}
                </div>

                <div className="font-semibold mb-1 break-words">{subtitle} <FontAwesomeIcon icon={faArrowRight} /></div>

                <TextClamp text={text} maxLines={3} textClassName="text-sm text-black-600 leading-relaxed" />
            </div>

            <div className="flex flex-wrap justify-between gap-2 p-4 border-t">
                <button className="px-4 py-2 rounded-full bg-white-200 text-black-600" onClick={onCancel}>
                    {cancelText}
                </button>
                <button className="px-4 py-2 rounded-full bg-primary-600 text-white-00" onClick={onSubmit}>
                    {submitText}
                </button>
            </div>
        </div>
    );
}

export default Card;