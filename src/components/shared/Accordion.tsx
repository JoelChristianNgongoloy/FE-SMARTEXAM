import React, { useState, useRef } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBookmark, faChevronDown, faChevronUp } from '@fortawesome/free-solid-svg-icons';

interface AccordionProps {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}

const Accordion: React.FC<AccordionProps> = ({ title, children, defaultOpen = false }) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const contentRef = useRef<HTMLDivElement>(null);

  return (
    <div className="w-full max-w-2xl mb-3 font-sans">
      <div className="overflow-hidden rounded-[24px] bg-[#F8F9FA] transition-all duration-300">
        {/* Header / Trigger */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex w-full items-center justify-between px-6 py-5 outline-none hover:bg-[#F1F3F5] transition-colors"
        >
          <div className="flex items-center gap-3">
            {/* Ikon Bookmark Sesuai Gambar */}
            <div className="flex items-center justify-center text-gray-400">
              <FontAwesomeIcon icon={faBookmark} className="text-sm" />
            </div>
            <span className={`text-sm font-semibold tracking-tight ${isOpen ? 'text-gray-900' : 'text-gray-500'}`}>
              {title}
            </span>
          </div>

          {/* Ikon Panah */}
          <div className="text-gray-400 text-xs">
            <FontAwesomeIcon icon={isOpen ? faChevronUp : faChevronDown} />
          </div>
        </button>

        {/* Content Area dengan Animasi Slide */}
        <div
          ref={contentRef}
          style={{
            maxHeight: isOpen ? `${contentRef.current?.scrollHeight}px` : '0px',
            opacity: isOpen ? 1 : 0
          }}
          className="transition-all duration-500 ease-in-out"
        >
          <div className="px-14 pb-6 pt-0">
            <div className="text-sm text-gray-500 leading-relaxed">
              {children}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Accordion;