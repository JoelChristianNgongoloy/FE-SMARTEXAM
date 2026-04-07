import React, { useState, useRef } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBookmark, faChevronDown, faChevronUp } from '@fortawesome/free-solid-svg-icons';
import { cn } from '@/lib/utils';

interface AccordionProps {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
  className?: string;
}

const Accordion: React.FC<AccordionProps> = ({ title, children, defaultOpen = false, className }) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const contentRef = useRef<HTMLDivElement>(null);

  return (
    <div className={cn("w-full max-w-2xl mb-3 font-sans", className)}>
        <div className="overflow-hidden rounded-[24px] bg-white-00 transition-all duration-300">
        {/* Header / Trigger */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex w-full items-center justify-between px-6 py-5 outline-none hover:bg-white-100 transition-colors"
        >
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center text-white-400">
              <FontAwesomeIcon icon={faBookmark} className="text-sm" />
            </div>
            <span className={cn("text-sm font-semibold tracking-tight", isOpen ? "text-black-900" : "text-white-500")}>
              {title}
            </span>
          </div>

          <div className="text-white-400 text-xs">
            <FontAwesomeIcon icon={isOpen ? faChevronUp : faChevronDown} />
          </div>
        </button>

        {/* Content Area */}
        <div
          ref={contentRef}
          style={{
            maxHeight: isOpen ? `${contentRef.current?.scrollHeight}px` : '0px',
            opacity: isOpen ? 1 : 0
          }}
          className="transition-all duration-500 ease-in-out"
        >
          <div className="px-14 pb-6 pt-0">
            <div className="text-sm text-white-500 leading-relaxed">
              {children}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Accordion;