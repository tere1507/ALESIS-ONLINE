import React, { useState } from 'react';
import { Meteor } from 'meteor/meteor';
import { toast } from 'react-toastify';
import { X, Landmark } from 'lucide-react';

export const DepositModal = ({ isOpen, onClose }) => {
  const [amount, setAmount] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    const depositAmount = parseFloat(amount);

    if (isNaN(depositAmount) || depositAmount <= 0) {
      return toast.error('Por favor, ingresa un monto válido.');
    }

    setIsLoading(true);
    try {
      
      await Meteor.callAsync('transactions.deposit', { amount: depositAmount });
      toast.success(`¡You have entered $${depositAmount.toFixed(2)} correctly!`);
      setAmount('');
      onClose();
    } catch (error) {
      toast.error(error.reason || 'An error occurred while processing the money deposit.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center items-center z-50">
      <div className="bg-slate-800 rounded-lg p-8 w-full max-w-md m-4 border border-cyan-400/100 relative">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-white">
          <X />
        </button>
        
        <div className="flex items-center mb-6">
          <Landmark className="w-8 h-8 text-cyan-400 mr-4" />
          <h2 className="text-2xl font-bold text-white">Deposit Money</h2>
        </div>

        <p className="text-gray-400 mb-6">Enter the amount to you account Alesis.</p>

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label htmlFor="amount" className="block text-sm font-medium text-gray-300 mb-2">Amount to be insert</label>
            <input
              type="text"
              id="amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              step="0.01"
              className="w-full bg-slate-700 border border-slate-600 rounded-md p-3 text-white focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500"
              disabled={isLoading}
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-3 px-4 rounded-md transition duration-300 disabled:bg-gray-500"
          >
            {isLoading ? 'Processing...' : 'Confirm process'}
          </button>
        </form>
      </div>
    </div>
  );
};