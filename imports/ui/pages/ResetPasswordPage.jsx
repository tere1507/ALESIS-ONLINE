import React, { useState, useEffect } from 'react';
import { Accounts } from 'meteor/accounts-base';
import { toast } from 'react-toastify';
import { Lock, Eye, EyeOff } from 'lucide-react';

export const ResetPasswordPage = ({ navigateTo }) => {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [token, setToken] = useState(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const tokenFromQuery = params.get('token');

    if (tokenFromQuery) {
      setToken(tokenFromQuery);
      return;
    }

    const parts = window.location.pathname.split('/').filter(Boolean);
    if (parts[0] === 'reset-password' && parts[1]) {
      setToken(parts[1]);
      const normalized = `/reset-password?token=${encodeURIComponent(parts[1])}`;
      window.history.replaceState({}, '', normalized);
      return;
    }

    toast.error('Token de restablecimiento no encontrado. Intenta de nuevo.');
    navigateTo('login');
  }, [navigateTo]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!token) return;
    setIsLoading(true);

    Accounts.resetPassword(token, password, (error) => {
      if (error) {
        toast.error(error.reason || 'Ocurrió un error al restablecer la contraseña.');
      } else {
        toast.success('¡Contraseña restablecida correctamente! Ya puedes iniciar sesión.');
        navigateTo('login');
      }
      setIsLoading(false);
    });
  };

  return (
    <div className="flex-grow flex items-center justify-center p-4">
      <div className="w-full max-w-sm bg-slate-800 rounded-lg p-8 border border-cyan-400/30">
        <h2 className="text-3xl font-bold text-white text-center mb-6">Reset Password</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-6">
            <label htmlFor="password" className="block text-sm font-medium text-gray-300 mb-2">
              New Password
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
                <Lock size={20} />
              </span>
              <input
                type={showPassword ? 'text' : 'password'}
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-slate-700 border border-slate-600 rounded-md p-3 pl-10 pr-10 text-white focus:ring-2 focus:ring-cyan-500"
                disabled={isLoading}
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400 hover:text-white"
                tabIndex={-1}
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-3 px-4 rounded-md transition disabled:bg-gray-500"
          >
            {isLoading ? 'Resetting...' : 'Reset Password'}
          </button>
        </form>
      </div>
    </div>
  );
};
