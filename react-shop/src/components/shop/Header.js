import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import MobileLogo from '../../assets/images/1.png';
import { useCart } from '../../contexts/CartContext';
import { useAuth } from '../Auth/AuthContext';
import { FaShoppingCart, FaUser, FaSearch, FaAngleDown } from 'react-icons/fa';
import LoginPromptModal from '../../pages/shop/LoginPromptModal';
import { productService } from '../../services/shop/productService';

const HeaderStyles = `
  .main-header { display: flex; justify-content: space-between; align-items: center; padding: 15px 40px; background: #fff; border-bottom: 1px solid #e0e0e0; position: sticky; top:0; z-index: 1000; box-shadow: 0 4px 12px rgba(0,0,0,0.08); }
  .header-logo-container { display: flex; align-items: center; text-decoration: none; cursor: pointer; }
  .header-logo-image { height: 45px; margin-right: 12px; }
  .header-logo-text { font-size: 2.2em; font-weight: 700; color: #007bff; letter-spacing: -0.5px; }
  .header-search-bar { flex-grow: 1; margin: 0 30px; position: relative; max-width: 500px; }
  .header-search-input { width: 100%; padding: 10px 45px 10px 20px; border: 1px solid #ced4da; border-radius: 30px; font-size: 1em; outline: none; transition: all 0.3s ease; }
  .header-search-input::placeholder { color: #888; }
  .header-search-input:focus { border-color: #007bff; box-shadow: 0 0 0 0.2rem rgba(0,123,255,0.25); }
  .header-search-button { position: absolute; right: 15px; top: 50%; transform: translateY(-50%); background: none; border: none; color: #007bff; cursor: pointer; font-size: 1.1em; transition: color 0.2s ease; }
  .header-search-button:hover { color: #0056b3; }
  .search-results-dropdown { position: absolute; top: 100%; left:0; right:0; background: #fff; border: 1px solid #ccc; border-radius: 6px; max-height: 300px; overflow-y: auto; z-index: 10; list-style: none; margin: 0; padding: 0; }
  .search-results-dropdown li { padding: 8px 16px; cursor: pointer; border-bottom: 1px solid #eee; }
  .search-results-dropdown li:hover { background-color: #f0f2f5; }
  .header-nav { display: flex; align-items: center; }
  .header-nav-link { text-decoration: none; color: #343a40; margin-left: 25px; font-weight: 600; font-size: 1.05em; display: flex; align-items: center; transition: color 0.2s ease; }
  .header-nav-link:hover { color: #007bff; }
  .header-nav-link .cart-icon, .header-nav-link .user-icon { margin-right: 7px; font-size: 1.2em; }
  .cart-link { position: relative; }
  .cart-count { position: absolute; top: -8px; right: -15px; background-color: #dc3545; color: white; border-radius: 50%; padding: 2px 7px; font-size: 0.75em; font-weight: bold; line-height: 1; min-width: 22px; text-align: center; }
  @media (max-width: 768px) { .main-header { flex-wrap: wrap; justify-content: center; padding: 15px; } .header-logo-container { width: 100%; justify-content: center; margin-bottom: 15px; } .header-search-bar { width: 100%; margin: 0 0 15px 0; max-width: none; } .header-nav { width: 100%; justify-content: center; } .header-nav-link { margin: 0 10px; } }
`;

function Header() {
  const { getTotalItems } = useCart();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [showLoginPrompt, setShowLoginPrompt] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const dropdownRef = useRef(null);

  // Click ngoài dropdown user
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Real-time search
  useEffect(() => {
    const delay = setTimeout(() => {
      if (searchTerm.trim() !== '') {
        productService.searchByName(searchTerm.trim())
          .then(data => setSearchResults(data))
          .catch(err => console.error(err));
      } else {
        setSearchResults([]);
      }
    }, 300);
    return () => clearTimeout(delay);
  }, [searchTerm]);

  const handleCartClick = (e) => {
    e.preventDefault();
    if (!user) {
      setShowLoginPrompt(true);
      return;
    }
    navigate('/giohang');
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchTerm.trim() === '') return;
    navigate(`/search?query=${searchTerm}`);
  };

  return (
    <>
      <style>{HeaderStyles}</style>
      <header className="main-header">
        <Link to="/" className="header-logo-container">
          <img src={MobileLogo} alt="Logo" className="header-logo-image" />
          <span className="header-logo-text">React-Shop</span>
        </Link>

        <div className="header-search-bar">
          <form style={{ flexGrow: 1, display: 'flex' }} onSubmit={handleSearchSubmit}>
            <input
              type="text"
              placeholder="Tìm kiếm điện thoại, phụ kiện..."
              className="header-search-input"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button type="submit" className="header-search-button"><FaSearch /></button>
          </form>

          {searchResults.length > 0 && (
            <ul className="search-results-dropdown">
              {searchResults.map(p => (
                <li key={p.id} onClick={() => { navigate(`/shop/${p.id}`); setSearchResults([]); }}>
                  {p.name}
                </li>
              ))}
            </ul>
          )}
        </div>

        <nav className="header-nav">
          <Link to="/" className="header-nav-link">Cửa hàng</Link>

          <div className="header-nav-link cart-link" onClick={handleCartClick}>
            <FaShoppingCart className="cart-icon" />
            {getTotalItems() > 0 && <span className="cart-count">{getTotalItems()}</span>}
            Giỏ hàng
          </div>

          {user ? (
            <div className="user-dropdown" ref={dropdownRef} style={{ position: 'relative' }}>
              <button onClick={() => setOpen(!open)} className="header-nav-link" style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, display: 'flex', alignItems: 'center', gap: '5px' }}>
                <FaUser className="user-icon" /> {user.username} <FaAngleDown />
              </button>
              {open && (
                <ul style={{ position: 'absolute', top: '100%', right: 0, background: '#fff', border: '1px solid #ccc', borderRadius: '6px', listStyle: 'none', padding: '8px 0', margin: 0, minWidth: '150px', boxShadow: '0 4px 12px rgba(0,0,0,0.15)', zIndex: 10 }}>
                  <li><Link to="/profile" onClick={() => setOpen(false)} style={{ display: 'block', padding: '8px 16px', textDecoration: 'none', color: '#333' }}>Profile</Link></li>
                  <li><Link to="/orders" onClick={() => setOpen(false)} style={{ display: 'block', padding: '8px 16px', textDecoration: 'none', color: '#333' }}>Orders</Link></li>
                  <li><button onClick={logout} style={{ display: 'block', padding: '8px 16px', width: '100%', background: 'none', border: 'none', textAlign: 'left', cursor: 'pointer', color: '#333' }}>Đăng xuất</button></li>
                </ul>
              )}
            </div>
          ) : (
            <Link to="/login" className="header-nav-link"><FaUser className="user-icon" /> Đăng nhập</Link>
          )}
        </nav>

        <LoginPromptModal
          open={showLoginPrompt}
          onClose={() => setShowLoginPrompt(false)}
          onLogin={() => navigate('/login')}
          onRegister={() => navigate('/register')}
        />
      </header>
    </>
  );
}

export default Header;
