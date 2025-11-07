// src/components/Navbar.js
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav style={{ background: 'green', padding: '10px' }}>
      <Link to="/" style={{ color: 'white', marginRight: '10px' }}>Home</Link>
      <Link to="/podcasts" style={{ color: 'white', marginRight: '10px' }}>Podcasts</Link>
      <Link to="/climate" style={{ color: 'white', marginRight: '10px' }}>Climate</Link>
      <Link to="/tips" style={{ color: 'white', marginRight: '10px' }}>Tips</Link>
    </nav>
  );
}

export default Navbar;
