import { useState } from 'react';
import './checkbox.scss';

export default function CheckBox({isActive, change}){
    const [active, setActive] = useState(isActive);

    return(
        <button onClick={() => {setActive(prev => !prev); change()}} className={`checkbox${active ? "--active" : ""}`}>
            <div className={`checkbox__dot${active ? "--active" : ""}`}></div>
        </button>
    )
}