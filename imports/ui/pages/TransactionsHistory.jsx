import React from 'react';
import { useTracker } from 'meteor/react-meteor-data';
import { Meteor } from 'meteor/meteor';
import { TransactionsCollection } from '../../api/transactions/transactions';
import { History, ArrowRight, ArrowLeft } from 'lucide-react';
import { MatrixBackground } from '../components/MatrixBackground';

export const TransactionsHistory = ({ navigateTo }) => {
  const { transactions, isLoading } = useTracker(() => {
    const subscription = Meteor.subscribe('transactions.history');
    return {
      transactions: TransactionsCollection.find({}, { sort: { createdAt: -1 } }).fetch(),
      isLoading: !subscription.ready(),
    };
  });

  const getTransactionIcon = (type) => {
    if (type === 'deposit') {
      return <span className="text-emerald-400"><ArrowLeft size={20} /></span>;
    }
    if (type === 'transfer_out') {
      return <span className="text-red-400"><ArrowRight size={20} /></span>;
    }
    if (type === 'transfer_in') {
      return <span className="text-emerald-400"><ArrowLeft size={20} /></span>;
    }
    return null;
  };

  const formatAmount = (amount) => {
    // Si el monto es negativo, lo mostramos sin el signo y en color rojo.
    const isNegative = amount < 0;
    const formattedAmount = `$${Math.abs(amount).toFixed(2)}`; //lo que esta dentro de los templates literal se evalua como javascript
    return (
      <span className={isNegative ? 'text-red-400' : 'text-emerald-400'}>
        {formattedAmount}
      </span>
    );
  };

  return (
    <div className="relative flex-grow w-full min-h-screen flex flex-col items-center p-4 sm:p-8">
      <MatrixBackground />
      <div className="z-10 w-full max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-white flex items-center">
            <History className="w-8 h-8 text-cyan-400 mr-4" /> Movement History
          </h1>
          <button
            onClick={() => navigateTo('dashboard')}
            className="bg-slate-700 hover:bg-slate-600 text-gray-300 font-semibold py-2 px-4 rounded-md transition duration-300"
          >
            Back
          </button>
        </div>

        {isLoading ? (
          <div className="text-center text-gray-400">Loading History...</div>
        ) : transactions.length === 0 ? (
          <div className="text-center text-gray-400">You still have no movements.</div>
        ) : (
          <div className="space-y-4">
            {transactions.map(transaction => (
              <div 
                key={transaction._id} 
                className="flex items-center justify-between bg-slate-800/80 backdrop-blur-sm border border-cyan-400/20 rounded-lg p-4 transition-transform hover:scale-[1.01]"
              >
                <div className="flex items-center space-x-4">
                  <div className="p-2 rounded-full bg-slate-700">
                    {getTransactionIcon(transaction.type)}
                  </div>
                  <div>
                    <p className="text-lg font-semibold text-white">
                      {transaction.description}
                    </p>
                    <p className="text-sm text-gray-400">
                      {transaction.createdAt.toLocaleString()}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-lg font-bold">
                    {formatAmount(transaction.amount)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};