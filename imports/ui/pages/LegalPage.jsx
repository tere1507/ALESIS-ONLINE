import React from "react";

export const LegalPage = ( { navigateTo } ) => {

    return (
    <div className="flex-grow flex items-center justify-center p-8 bg-slate-900 text-white">
      <div className="max-w-3xl mx-auto text-center">
        <h1 className="text-3xl font-bold mb-4 text-cyan-400">Notice Legal</h1>
        <p className="text-gray-300 leading-relaxed">
          This is the legal notice for Alesis Wallet. All information contained on this page is for informational purposes only and does not constitute financial advice. Use of this platform implies acceptance of its terms and conditions.        </p>
      {/* Usamos 'navigateTo' que ahora es accesible */}
        <button
          onClick={() => navigateTo('dashboard')}
          className="bg-cyan-700 hover:bg-slate-600 text-gray-300 font-semibold py-2 px-4 rounded-md transition duration-300 mt-5"
        >
          Back 
        </button>
      
      </div>
      
    </div>
    )
}