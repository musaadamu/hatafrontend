import { Outlet, Link, useNavigate } from 'react-router-dom';
import { Home, BarChart3, History, Settings, LogOut, User } from 'lucide-react';

export default function Layout() {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-8">
              <Link to="/" className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold">H</span>
                </div>
                <span className="text-xl font-bold text-gray-900">HATA</span>
              </Link>
              
              <nav className="hidden md:flex space-x-6">
                <Link to="/" className="flex items-center space-x-1 text-gray-700 hover:text-primary-600">
                  <Home size={18} />
                  <span>Home</span>
                </Link>
                <Link to="/predict" className="flex items-center space-x-1 text-gray-700 hover:text-primary-600">
                  <BarChart3 size={18} />
                  <span>Predict</span>
                </Link>
                {token && (
                  <Link to="/history" className="flex items-center space-x-1 text-gray-700 hover:text-primary-600">
                    <History size={18} />
                    <span>History</span>
                  </Link>
                )}
                <Link to="/statistics" className="flex items-center space-x-1 text-gray-700 hover:text-primary-600">
                  <BarChart3 size={18} />
                  <span>Statistics</span>
                </Link>
                {user.role === 'admin' && (
                  <Link to="/admin" className="flex items-center space-x-1 text-gray-700 hover:text-primary-600">
                    <Settings size={18} />
                    <span>Admin</span>
                  </Link>
                )}
              </nav>
            </div>

            <div className="flex items-center space-x-4">
              {token ? (
                <>
                  <div className="flex items-center space-x-2">
                    <User size={18} className="text-gray-600" />
                    <span className="text-sm text-gray-700">{user.name}</span>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="flex items-center space-x-1 text-gray-700 hover:text-red-600"
                  >
                    <LogOut size={18} />
                    <span>Logout</span>
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" className="text-gray-700 hover:text-primary-600">
                    Login
                  </Link>
                  <Link to="/register" className="btn-primary">
                    Register
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-sm">
              © 2025 HATA - Human-AI Text Attribution for African Languages
            </p>
            <p className="text-xs text-gray-400 mt-2">
              PhD Research Project | Hausa, Yoruba, Igbo, Nigerian Pidgin
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

