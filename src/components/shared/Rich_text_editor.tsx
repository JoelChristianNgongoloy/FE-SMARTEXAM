import { useId } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faBold, faItalic, faUnderline, 
  faListUl, faListOl, faLink, faImage, faExpand 
} from '@fortawesome/free-solid-svg-icons';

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
}

const RichTextEditor = ({ 
  label, 
  placeholder, 
  helperText, 
  error, 
  active, 
  maxLength = 5000, 
  value = "", 
  required 
}: RichTextEditorProps) => {
  const id = useId();

  // Logika warna border berdasarkan state
  const getBorderClass = () => {
    if (error) return 'border-error-500 ring-1 ring-error-500';
    if (active) return 'border-primary-500 ring-1 ring-primary-500';
    return 'border-gray-300';
  };

  return (
    <div className="flex flex-col w-full gap-1.5 mb-6 text-left">
      {/* Label */}
      {label && (
        <label htmlFor={id} className="text-sm font-medium text-gray-700 flex gap-1">
          {label} {required && <span className="text-error-500">*</span>}
        </label>
      )}

      {/* Editor Container */}
      <div className={`flex flex-col rounded-xl border bg-white overflow-hidden transition-all duration-200 ${getBorderClass()}`}>
        
        {/* Toolbar */}
        <div className="flex items-center justify-between px-3 py-2 border-b border-gray-100 bg-gray-50/50">
          <div className="flex items-center gap-4 text-gray-500">
            <div className="flex gap-3 border-r pr-3 border-gray-200">
              <FontAwesomeIcon icon={faBold} className="cursor-pointer hover:text-black" />
              <FontAwesomeIcon icon={faItalic} className="cursor-pointer hover:text-black" />
              <FontAwesomeIcon icon={faUnderline} className="cursor-pointer hover:text-black" />
            </div>
            <div className="flex gap-3 border-r pr-3 border-gray-200 text-xs font-bold">
              <span>H1</span> <span>H2</span> <span>H3</span>
            </div>
            <div className="flex gap-3 border-r pr-3 border-gray-200">
              <FontAwesomeIcon icon={faListUl} className="cursor-pointer hover:text-black" />
              <FontAwesomeIcon icon={faListOl} className="cursor-pointer hover:text-black" />
            </div>
            <div className="flex gap-3">
              <FontAwesomeIcon icon={faLink} className="cursor-pointer hover:text-black" />
              <FontAwesomeIcon icon={faImage} className="cursor-pointer hover:text-black" />
            </div>
          </div>
          <FontAwesomeIcon icon={faExpand} className="text-gray-400 cursor-pointer hover:text-black" />
        </div>

        {/* Input Area */}
        <textarea
          id={id}
          className="p-4 min-h-37.5 outline-none text-gray-800 resize-y placeholder:text-gray-400"
          placeholder={placeholder || "Type here..."}
          defaultValue={value}
        />
      </div>

      {/* Footer (Char Count & Caption) */}
      <div className="flex flex-col gap-1 mt-1">
        <span className="text-[11px] text-gray-400">
          {value.length} / {maxLength} characters
        </span>
        {helperText && (
          <div className={`flex items-center gap-1.5 text-xs ${error ? 'text-error-500' : 'text-gray-500'}`}>
            <div className={`w-1.5 h-1.5 rounded-full ${error ? 'bg-error-500' : 'bg-gray-400'}`} />
            {helperText}
          </div>
        )}
      </div>
    </div>
  );
};

export default RichTextEditor;