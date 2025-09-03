import React, { useState } from "react";
import { Meteor } from 'meteor/meteor';
import { toast } from 'react-toastify';
import { User, Lock, Eye, EyeOff } from 'lucide-react';

export const LoginPage = ({ navigateTo }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);

    Meteor.loginWithPassword(email, password, (error) => {
      if (error) {
        toast.error(error.reason || 'Error al iniciar sesión');
      } else {
        toast.success('Sesión iniciada correctamente ✅');
        navigateTo('dashboard');
      }
      setIsLoading(false);
    });
  };

  return (
    <div className="flex-grow flex items-center justify-center p-4">
      <div className="w-full max-w-sm bg-slate-800 rounded-lg p-8 border border-cyan-400/30">
        <h2 className="text-3xl font-bold text-white text-center mb-6">Login</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">Email</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
                <User size={20} />
              </span>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="tu.email@ejemplo.com"
                className="w-full bg-slate-700 border border-slate-600 rounded-md p-3 pl-10 text-white focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500"
                disabled={isLoading}
                required
              />
            </div>
          </div>
          <div className="mb-6">
            <label htmlFor="password" className="block text-sm font-medium text-gray-300 mb-2">Password</label>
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
                className="w-full bg-slate-700 border border-slate-600 rounded-md p-3 pl-10 pr-10 text-white focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500"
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
            className="w-full bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-3 px-4 rounded-md transition duration-300 disabled:bg-gray-500"
          >
            {isLoading ? 'Loading...' : 'Login'}
          </button>
        </form>

        <div className="mt-4 text-center">
          <button
            onClick={() => navigateTo('forgot-password')}
            className="text-cyan-400 hover:underline text-sm"
          >
            ¿Olvidaste tu contraseña?
          </button>
        </div>

        <div className="mt-4 text-center">
          <p className="text-gray-400 text-sm">
            ¿No tienes cuenta?
            <button
              onClick={() => navigateTo('signup')}
              className="text-cyan-400 hover:underline ml-1"
            >
              Regístrate
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};
