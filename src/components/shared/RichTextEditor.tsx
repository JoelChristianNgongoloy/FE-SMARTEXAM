import { useId, useRef, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faBold, faItalic, faUnderline, 
  faListUl, faListOl, faLink, faImage, faExpand 
} from '@fortawesome/free-solid-svg-icons';
import { cn } from '@/lib/utils';
import { useAutoResize } from '@/hooks/useAutoResize';

interface RichTextEditorProps {
  label?: string;
  placeholder?: string;
  helperText?: string;
  error?: boolean;
  active?: boolean;
  maxLength?: number;
  value?: string;
  onChange?: (val: string) => void;
  required?: boolean;
  className?: string;
}

const RichTextEditor = ({ 
  label, 
  placeholder, 
  helperText, 
  error, 
  active, 
  maxLength = 5000, 
  value = "", 
  onChange,
  required,
  className, 
}: RichTextEditorProps) => {
  const id = useId();
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const resize = useAutoResize(textareaRef, { minLines: 5, maxLines: 30, paddingY: 32 });
  const [internalValue, setInternalValue] = useState(value);

  const wrapSelection = (before: string, after: string) => {
    const ta = textareaRef.current;
    if (!ta) return;
    const start = ta.selectionStart;
    const end = ta.selectionEnd;
    const selected = internalValue.slice(start, end);
    const newVal = internalValue.slice(0, start) + before + selected + after + internalValue.slice(end);
    setInternalValue(newVal);
    onChange?.(newVal);
    // Restore cursor position after wrap
    requestAnimationFrame(() => {
      ta.focus();
      ta.setSelectionRange(start + before.length, end + before.length);
    });
  };

  const insertPrefix = (prefix: string) => {
    const ta = textareaRef.current;
    if (!ta) return;
    const start = ta.selectionStart;
    const lineStart = internalValue.lastIndexOf('\n', start - 1) + 1;
    const newVal = internalValue.slice(0, lineStart) + prefix + internalValue.slice(lineStart);
    setInternalValue(newVal);
    onChange?.(newVal);
    requestAnimationFrame(() => {
      ta.focus();
      ta.setSelectionRange(start + prefix.length, start + prefix.length);
    });
  };

  return (
    <div className={cn("flex flex-col w-full gap-1.5 mb-6 text-left", className)}>
      {label && (
        <label htmlFor={id} className="text-sm font-medium text-black-700 flex gap-1">
          {label} {required && <span className="text-error-500">*</span>}
        </label>
      )}

      <div className={cn(
        "flex flex-col rounded-xl border bg-white-00 overflow-hidden transition-all duration-200",
        error && "border-error-500 ring-1 ring-error-500",
        !error && active && "border-primary-500 ring-1 ring-primary-500",
        !error && !active && "border-white-300",
      )}>
        {/* Toolbar */}
        <div className="flex items-center justify-between px-3 py-2 border-b border-white-100 bg-white-00">
          <div className="flex items-center gap-4 text-white-500">
            <div className="flex gap-3 border-r pr-3 border-white-200">
              <button type="button" onClick={() => wrapSelection('**', '**')} title="Bold"><FontAwesomeIcon icon={faBold} className="cursor-pointer hover:text-black-900" /></button>
              <button type="button" onClick={() => wrapSelection('*', '*')} title="Italic"><FontAwesomeIcon icon={faItalic} className="cursor-pointer hover:text-black-900" /></button>
              <button type="button" onClick={() => wrapSelection('<u>', '</u>')} title="Underline"><FontAwesomeIcon icon={faUnderline} className="cursor-pointer hover:text-black-900" /></button>
            </div>
            <div className="flex gap-3 border-r pr-3 border-white-200 text-xs font-bold">
              <button type="button" onClick={() => insertPrefix('# ')} title="Heading 1">H1</button>
              <button type="button" onClick={() => insertPrefix('## ')} title="Heading 2">H2</button>
              <button type="button" onClick={() => insertPrefix('### ')} title="Heading 3">H3</button>
            </div>
            <div className="flex gap-3 border-r pr-3 border-white-200">
              <button type="button" onClick={() => insertPrefix('- ')} title="Bullet List"><FontAwesomeIcon icon={faListUl} className="cursor-pointer hover:text-black-900" /></button>
              <button type="button" onClick={() => insertPrefix('1. ')} title="Numbered List"><FontAwesomeIcon icon={faListOl} className="cursor-pointer hover:text-black-900" /></button>
            </div>
            <div className="flex gap-3">
              <button type="button" onClick={() => wrapSelection('[', '](url)')} title="Link"><FontAwesomeIcon icon={faLink} className="cursor-pointer hover:text-black-900" /></button>
              <button type="button" onClick={() => wrapSelection('![alt](', ')')} title="Image"><FontAwesomeIcon icon={faImage} className="cursor-pointer hover:text-black-900" /></button>
            </div>
          </div>
          <FontAwesomeIcon icon={faExpand} className="text-white-400 cursor-pointer hover:text-black-900" />
        </div>

        <textarea
          ref={textareaRef}
          id={id}
          className="p-4 min-h-37.5 outline-none text-black-800 resize-none placeholder:text-white-400"
          placeholder={placeholder || "Type here..."}
          value={internalValue}
          onChange={(e) => {
            setInternalValue(e.target.value);
            onChange?.(e.target.value);
          }}
          onInput={resize}
        />
      </div>

      <div className="flex flex-col gap-1 mt-1">
        <span className="text-[11px] text-white-400">
          {internalValue.length} / {maxLength} characters
        </span>
        {helperText && (
          <div className={cn("flex items-center gap-1.5 text-xs", error ? "text-error-500" : "text-white-500")}>
            <div className={cn("w-1.5 h-1.5 rounded-full", error ? "bg-error-500" : "bg-white-400")} />
            {helperText}
          </div>
        )}
      </div>
    </div>
  );
};

export default RichTextEditor;