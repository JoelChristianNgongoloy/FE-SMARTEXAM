import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faXmark } from "@fortawesome/free-solid-svg-icons";

function Card(card: any) {
    return (
        <div className="w-80 shadow-[0_10px_30px_rgba(0,0,0,0.1)] overflow-hidden animate-[fadeIn_0.3s_ease] rounded-[20px]" style={{ background: '#fff' }} id="card">
            <div className="flex items-center justify-between p-4 border-b-[#eee] border-b border-solid">
                <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 flex items-center justify-center text-[#1e88e5] font-[bold] rounded-[50%]"><FontAwesomeIcon icon={card.icon} /> </div>
                    <div>
                        <div className="font-semibold text-sm">{card.title}</div>
                        <div className="text-xs text-[#777]">{card.description}</div>
                    </div>
                </div>
                <div className="cursor-pointer text-sm text-[#aaa]" onClick={card.onClose}>
                    <FontAwesomeIcon icon={faXmark} />
                </div>
            </div>

            <div className="p-4">
                <div className="w-20 h-20 bg-[10px_10px] mb-3 rounded-[50%]" style={{ background: 'repeating-conic-gradient(#ddd 0% 25%, transparent 0% 50%)' }}></div>

                <div className="inline-block text-[#1e88e5] text-xs mb-2.5 px-2.5 py-1 rounded-[20px]" style={{background: '#e8f2ff'}}><FontAwesomeIcon icon={card.labelIcon} /> {card.label}</div>

                <div className="font-semibold mb-[5px]">{card.subtitle} <FontAwesomeIcon icon={faArrowRight} /></div>

                <div className="text-[13px] text-[#666] leading-normal">
                    {card.text}
                </div>
            </div>

            <div className="flex justify-between p-4 border-t-[#eee] border-t border-solid">
                <button className="cursor-pointer text-sm px-[18px] py-2.5 rounded-[20px] border-[none] text-[#4a90a4]" style={{background: '#e6f0f5'}} onClick={card.onCancel}>
                    {card.cancelText}
                </button>
                <button className="cursor-pointer text-sm px-[18px] py-2.5 rounded-[20px] border-[none] text-white" style={{ background: '#1e88e5' }} onClick={card.onSubmit}>
                    {card.submitText}
                </button>
            </div>
        </div>
    );
}

export default Card;