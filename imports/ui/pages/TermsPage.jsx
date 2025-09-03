import React, { useState } from "react";

// Recibimos 'navigateTo' como una prop
export const TermsPage = ({ navigateTo }) => { 
  // Estado para controlar el checkbox
  const [agreed, setAgreed] = useState(false);

  return (
    <div className="flex-grow flex items-center justify-center p-8 bg-slate-900 text-white">
      <div className="max-w-3xl mx-auto text-center">

        <h1 className="text-3xl font-bold mb-4 text-cyan-400">Terms adn Conditions</h1>
        <p className="text-gray-300 leading-relaxed mb-6">
          By using Alesis Wallet, you agree to our terms and conditions. This includes the handling of your data, user responsibilities, and privacy policies. Please ensure you read and fully understand these terms before using our services.        </p>

        {/* Checkbox para aceptar los términos */}
        <div className="flex items-center justify-center space-x-2">
          <input
            type="checkbox"
            id="terms-checkbox"
            checked={agreed}
            onChange={(e) => setAgreed(e.target.checked)}
            className="w-4 h-4 text-cyan-400 bg-gray-700 border-gray-600 rounded focus:ring-cyan-500"
          />
          <label htmlFor="terms-checkbox" className="text-gray-300 text-sm cursor-pointer">
            I have read and accept the terms and conditions.
          </label>
        </div>
      
        {/* Usamos 'navigateTo' que ahora es accesible */}
        <button
          onClick={() => navigateTo('dashboard')}
          className="bg-cyan-700 hover:bg-slate-600 text-gray-300 font-semibold py-2 px-4 rounded-md transition duration-300 mt-4"
        >
          Back 
        </button>

      </div>
    </div>
  );
};