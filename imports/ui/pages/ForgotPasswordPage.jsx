import React, { useState } from 'react';
import { Accounts } from 'meteor/accounts-base';
import { toast } from 'react-toastify';
import { Mail, ArrowLeftCircle } from 'lucide-react';

export const ForgotPasswordPage = ({ setCurrentView }) => {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      await new Promise((resolve) => {
        Accounts.forgotPassword({ email }, () => resolve());
      });
      toast.success('Si tu correo está registrado, recibirás un enlace para restablecer tu contraseña.');
      setCurrentView('login');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex-grow flex items-center justify-center p-4">
      <div className="w-full max-w-sm bg-slate-800 rounded-lg p-8 border border-cyan-400/30">
        <h2 className="text-3xl font-bold text-white text-center mb-6">Recuperar Contraseña</h2>
        <p className="text-gray-300 text-sm text-center mb-6">
          Ingresa tu correo electrónico para recibir un enlace de restablecimiento.
        </p>
        <form onSubmit={handleSubmit}>
          <div className="mb-6">
            <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
              Correo Electrónico
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
                <Mail size={20} />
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
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-3 px-4 rounded-md transition duration-300 disabled:bg-gray-500"
          >
            {isLoading ? 'Enviando...' : 'Enviar Enlace'}
          </button>
        </form>

        <div className="mt-4 text-center">
          <button
            type="button"
            onClick={() => setCurrentView('login')}
            className="inline-flex items-center text-sm font-bold text-cyan-400 hover:text-cyan-300"
          >
            <ArrowLeftCircle className="mr-2" size={20} />
            Volver al inicio de sesión
          </button>
        </div>
      </div>
    </div>
  );
};
