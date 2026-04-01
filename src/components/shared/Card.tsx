import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faXmark } from "@fortawesome/free-solid-svg-icons";

function Card(card: any) {
    return (
        <div className="card" id="card">
            <div className="card-header">
                <div className="header-left">
                    <div className="icon"><FontAwesomeIcon icon={card.icon} /> </div>
                    <div>
                        <div className="title">{card.title}</div>
                        <div className="desc">{card.description}</div>
                    </div>
                </div>
                <div className="close-btn" onClick={card.onClose}>
                    <FontAwesomeIcon icon={faXmark} />
                </div>
            </div>

            <div className="card-body">
                <div className="image-placeholder"></div>

                <div className="label"><FontAwesomeIcon icon={card.labelIcon} /> {card.label}</div>

                <div className="subtitle">{card.subtitle} <FontAwesomeIcon icon={faArrowRight} /></div>

                <div className="text">
                    {card.text}
                </div>
            </div>

            <div className="card-footer">
                <button className="btn btn-cancel" onClick={card.onCancel}>
                    {card.cancelText}
                </button>
                <button className="btn btn-submit" onClick={card.onSubmit}>
                    {card.submitText}
                </button>
            </div>
        </div>
    );
}

export default Card;