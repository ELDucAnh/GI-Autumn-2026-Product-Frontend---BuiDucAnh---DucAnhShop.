import { useState } from 'react';
import { useNavigate, useLocation, Navigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { authApi } from '../api/authApi';
import { Button } from '../components/ui/Button';
import { Eye, EyeOff } from 'lucide-react';

export default function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const login = useAuthStore((state) => state.login);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || '/products';

  if (isAuthenticated) {
    return <Navigate to={from} replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!username || !password) {
      setError('Vui lòng nhập đầy đủ thông tin');
      return;
    }

    try {
      setIsLoading(true);
      setError('');
      const response = await authApi.login({ username, password });
      
      if (response.success) {
        login(response.data.accessToken, response.data.user);
        navigate(from, { replace: true });
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Tên đăng nhập hoặc mật khẩu không đúng');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex h-screen w-full font-inter">
      {/* Left side - Dark Theme */}
      <div className="hidden lg:flex flex-col items-center justify-center w-1/2 bg-black text-white p-12">
        <h1 className="font-anton text-6xl tracking-wide mb-4">DucAnhShop.</h1>
        <p className="text-gray-400 uppercase tracking-widest text-sm">Define Your Style.</p>
      </div>

      {/* Right side - Login Form */}
      <div className="flex flex-col items-center justify-center w-full lg:w-1/2 bg-white p-6 sm:p-12">
        <div className="w-full max-w-[380px]">
          <h2 className="font-anton text-3xl uppercase mb-2">Đăng Nhập</h2>
          <p className="text-gray-text text-sm mb-8">Chào mừng trở lại DucAnhShop</p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <input
                type="text"
                placeholder="Tên đăng nhập"
                value={username}
                onChange={(e) => {
                  setUsername(e.target.value);
                  setError('');
                }}
                className={`w-full border p-4 text-sm focus:outline-none transition-colors ${
                  error ? 'border-red-500 focus:border-red-500' : 'border-gray-border focus:border-black'
                }`}
              />
            </div>

            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Mật khẩu"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError('');
                }}
                className={`w-full border p-4 text-sm focus:outline-none transition-colors ${
                  error ? 'border-red-500 focus:border-red-500' : 'border-gray-border focus:border-black'
                }`}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-text hover:text-black"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            {error && (
              <p className="text-red-500 text-sm mt-1">{error}</p>
            )}

            <div className="flex items-center justify-between mt-4">
              <label className="flex items-center space-x-2 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 accent-black border-gray-border" />
                <span className="text-sm text-gray-text">Ghi nhớ đăng nhập</span>
              </label>
              <a href="#" className="text-sm text-black underline">Quên mật khẩu?</a>
            </div>

            <div className="pt-4">
              <Button type="submit" size="lg" isLoading={isLoading}>
                Đăng Nhập
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
