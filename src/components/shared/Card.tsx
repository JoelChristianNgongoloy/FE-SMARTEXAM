import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faXmark } from "@fortawesome/free-solid-svg-icons";

function Card(card: any) {
    return (
        <div className="w-fit max-w-md bg-white rounded-2xl shadow-lg overflow-hidden animate-fadeIn" id="card">
            <div className="flex justify-between items-start p-4 border-b gap-3">
                <div className="flex gap-3 flex-1">
                    <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold shrink-0">
                        <FontAwesomeIcon icon={card.icon} />
                    </div>
                    <div>
                        <div className="font-semibold text-sm break-words">{card.title}</div>
                        <div className="text-xs text-gray-500 break-words">{card.description}</div>
                    </div>
                </div>
                <div onClick={card.onClose} className="text-gray-400 hover:text-gray-600 shrink-0">
                    <FontAwesomeIcon icon={faXmark} />
                </div>
            </div>

            <div className="p-4">
                <div className="w-20 h-20 rounded-full bg-gray-200 mb-3"></div>

                <div className="inline-block bg-blue-100 text-blue-600 text-xs px-3 py-1 rounded-full mb-3"><FontAwesomeIcon icon={card.labelIcon} /> {card.label}</div>

                <div className="font-semibold mb-1 break-words">{card.subtitle} <FontAwesomeIcon icon={faArrowRight} /></div>

                <div className="text-sm text-gray-600 break-words leading-relaxed">
                    {card.text}
                </div>
            </div>

            <div className="flex flex-wrap justify-between gap-2 p-4 border-t">
                <button className="px-4 py-2 rounded-full bg-gray-200 text-gray-600" onClick={card.onCancel}>
                    {card.cancelText}
                </button>
                <button className="px-4 py-2 rounded-full bg-blue-600 text-white" onClick={card.onSubmit}>
                    {card.submitText}
                </button>
            </div>
        </div>
    );
}

export default Card;