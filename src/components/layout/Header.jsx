import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Icon from '../ui/Icon';
import SearchBar from '../ui/SearchBar';
import logo from '../../assets/logo.png';
import { ROUTES } from '../../utils/constants';
import { useAuth } from '../../context/AuthContext';
import { selectCartCount } from '../../redux/cartSlice';

export default function Header() {
  const cartCount = useSelector(selectCartCount);
  const { isAuthenticated } = useAuth();

  return (
    <header className="header">
      <Link to={ROUTES.home} className="header__logo" aria-label="BN Designer — página inicial">
        <img src={logo} alt="BN Designer" />
      </Link>
      <div className="header__search"><SearchBar /></div>
      <nav className="header__actions" aria-label="Conta e carrinho">
        <Link to={isAuthenticated ? ROUTES.account : ROUTES.login} className="header__action">
          <Icon name="user" size={30} className="header__icon header__icon--orange" />
          <span className="header__label"><small>Minha Conta</small><strong>{isAuthenticated ? 'Minha área' : 'Acessar'}</strong></span>
        </Link>
        <Link to={ROUTES.files} className="header__action">
          <Icon name="files" size={28} className="header__icon header__icon--orange" />
          <span className="header__label"><small>Meus</small><strong>Arquivos</strong></span>
        </Link>
        <span className="header__divider" aria-hidden="true" />
        <Link to={ROUTES.cart} className="header__action header__cart" aria-label={`Carrinho, ${cartCount} ${cartCount === 1 ? 'item' : 'itens'}`}>
          <Icon name="cart" size={30} className="header__icon header__icon--orange" />
          {cartCount > 0 && <span className="header__badge">{cartCount}</span>}
        </Link>
      </nav>
    </header>
  );
}
