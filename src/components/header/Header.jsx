import { NavLink } from "react-router-dom"; // Corrige el import

const Header = () => {
    return (
        <header className="container__menu">
            <h1>Maquet<span className="container__site">Smart</span></h1>
            
            <nav className="container__nav">
                <a href="#nosotros">Nosotros</a>
                <a href="#galeria">Galería</a>
                <a href="#planes">Planes</a>
                <a href="#faq">Preguntas Frecuentes</a>
                <a href="#proforma">Proforma</a>
                <a href="#contacto">Contacto</a>
            </nav>

            <nav>
                <NavLink to="/login" className="button header__button-login">Ingresar</NavLink>
            </nav>
        </header>
    );
};

export default Header;
