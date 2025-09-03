import React from "react";

export const Footer = ( { navigateTo }) => {
    return (
        <footer className="bg-slate-900 border-t border-cyan-400/20 py-6 px-4 text-center">
      <div className="max-w-7xl mx-auto">
        <p className="text-gray-400 text-sm mb-4">
          &copy; {new Date().getFullYear()} Alesis Wallet. All rights reserved.
        </p>
        <div className="flex justify-center space-x-6 text-gray-400 text-sm">
          <button onClick={() => navigateTo('legal')} className="hover:text-cyan-400 transition-colors">
            Notice Legal
          </button>
          <button onClick={() => navigateTo('terms')} className="hover:text-cyan-400 transition-colors">
            Terms and Conditions
          </button>
        </div>
      </div>
    </footer>
    )
}