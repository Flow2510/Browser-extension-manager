import './header.scss';
import logo from '../../images/logo.svg';
import logoDark from '../../images/logodark.svg';
import moon from '../../images/icon-moon.svg'
import sun from '../../images/icon-sun.svg'

export default function Header({darkMode, themeHandleClick}) {

    return(
        <header className='header'>
            <img className='header__logo' src={darkMode ? logoDark : logo} alt="logo of the site" />
            <button className='header__button' onClick={themeHandleClick}>
                <img className='header__button-icon' src={darkMode? sun : moon} alt={`${darkMode? "sun icon" : "moon icon"}`} />
            </button>
        </header>
    )
}