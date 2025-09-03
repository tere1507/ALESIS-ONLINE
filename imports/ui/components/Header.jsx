import React, { useState } from "react";
import { useTracker } from "meteor/react-meteor-data";
import { Meteor } from 'meteor/meteor';
import { ContactList } from './ContactList';
import { Users, PlusCircle, LogOut, Eye, EyeOff } from 'lucide-react'; // íconos

export const Header = ({ navigateTo, openModal }) => {
  const [showContacts, setShowContacts] = useState(false);
  const user = useTracker(() => Meteor.user());
  const userLoggedIn = !!user;

  const toggleContacts = () => {
    setShowContacts(prev => !prev);
  };

  const handleLogout = () => {
    Meteor.logout(() => navigateTo('dashboard'));
  };

  return (
    <header className="bg-slate-900 border-b border-cyan-400/20 p-4 sticky top-0 z-20">
      <nav className="flex items-center justify-between max-w-7xl mx-auto">
        <div className="flex items-center space-x-2 cursor-pointer" onClick={() => navigateTo('dashboard')}>
          <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-wider">
            <span className="text-cyan-400">Alesis</span>
            <span className="text-slate-200">Wallet</span>
          </h1>
        </div>

        <div className="flex items-center space-x-4">
          {userLoggedIn ? (
            <>
              {/* Botón para mostrar/ocultar contactos con ícono */}
              <button 
                onClick={toggleContacts} 
                className="flex items-center gap-2 bg-cyan-500 text-white px-4 py-2 rounded hover:bg-cyan-600"
              >
                <Users size={18} />
                {showContacts ? 'Hide contacts' : 'View contacts'}
                {showContacts ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>

              {/* Lista de contactos */}
              {showContacts && (
                <div className="absolute top-16 right-4 w-96 max-h-96 overflow-auto z-50 bg-slate-800 p-4 rounded shadow-lg border border-cyan-400/30">
                  <ContactList />
                </div>
              )}

              {/* Nuevo contacto con ícono */}
              <button
                onClick={() => openModal('newContact')}
                className="flex items-center gap-2 bg-cyan-500 hover:bg-cyan-600 text-white font-semibold py-2 px-4 rounded-md transition duration-300"
              >
                <PlusCircle size={18} />
                New Contact
              </button>

              {/* Logout con ícono */}
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 bg-white hover:bg-red-600 text-black font-semibold py-2 px-4 rounded-md transition duration-300"
              >
                <LogOut size={18} />
                Logout
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => navigateTo('login')}
                className="bg-slate-700 hover:bg-slate-600 text-gray-300 font-semibold py-2 px-4 rounded-md transition duration-300"
              >
                Login
              </button>
              <button
                onClick={() => navigateTo('signup')}
                className="bg-cyan-500 hover:bg-cyan-600 text-white font-semibold py-2 px-4 rounded-md transition duration-300"
              >
                Signup
              </button>
            </>
          )}
        </div>
      </nav>
    </header>
  );
};
