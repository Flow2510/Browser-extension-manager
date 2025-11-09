import CheckBox from '../checkbox/checkbox';
import './card.scss';

export default function Card({ image, alt, title, text, isActive, remove, change}) {
    return(
        <article className='card'>
            <div className='card__content'>
                <img className='card__content-image' src={image} alt={alt} />
                <div className='card__content-wrapper'>
                    <h2 className='card__content-title'>{title}</h2>
                    <p className='card__content-text'>{text}</p>
                </div>
            </div>
            <div className='card__remove'>
                <button className='card__remove-button' onClick={remove}>Remove</button>
                <CheckBox 
                    isActive={isActive}
                    change={change}
                />
            </div>
        </article>
    )
}