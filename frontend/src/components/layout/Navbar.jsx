import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Button from '../common/Button';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navLinks = [
    { to: '/dashboard', label: 'Dashboard' },
    { to: '/analyze', label: 'Analyze' },
    { to: '/history', label: 'History' },
    { to: '/profile', label: 'Profile' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-paper-100/90 backdrop-blur-md border-b border-paper-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center gap-4">
          <Link to="/" className="flex items-center gap-2.5 shrink-0 group">
            <div className="w-8 h-8 bg-paper-200 border border-paper-300 rounded-lg flex items-center justify-center transition-transform duration-200 ease-crisp group-hover:scale-105">
              <span className="text-ink-900 font-display font-bold text-base">J</span>
            </div>
            <span className="font-display text-xl font-extrabold tracking-tight text-ink-900">
              JobFit
            </span>
          </Link>

          <div className="flex items-center gap-1 sm:gap-2">
            {user ? (
              <>
                {navLinks.map((link) => {
                  const isActive = location.pathname === link.to;
                  return (
                    <Link
                      key={link.to}
                      to={link.to}
                      className={`px-3.5 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-[background-color,color] duration-200 ease-crisp ${
                        isActive
                          ? 'text-ink-900 bg-paper-200 font-semibold'
                          : 'text-ink-500 hover:text-ink-900 hover:bg-paper-200/60'
                      }`}
                    >
                      {link.label}
                    </Link>
                  );
                })}
                <div className="w-px h-5 bg-paper-300 mx-1 sm:mx-2 hidden sm:block"></div>
                <button
                  onClick={handleLogout}
                  className="px-3.5 py-1.5 rounded-full text-sm font-medium text-ink-400 hover:text-red-400 hover:bg-red-500/10 whitespace-nowrap transition-[background-color,color] duration-200 ease-crisp"
                >
                  Log out
                </button>
              </>
            ) : (
              <>
                <Link to="/login">
                  <Button variant="ghost" className="text-sm">
                    Log in
                  </Button>
                </Link>
                <Link to="/register">
                  <Button className="text-sm">Get started</Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
