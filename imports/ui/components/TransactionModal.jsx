import React, { useState } from 'react';
import { Meteor } from 'meteor/meteor';
import { useTracker } from 'meteor/react-meteor-data';
import { toast } from 'react-toastify';
import { X, ArrowRightLeft } from 'lucide-react';
import { ContactsCollection } from '/imports/api/contacts/contacts';

export const TransactionModal = ({ isOpen, onClose }) => {
  const [contactId, setContactId] = useState('');
  const [amount, setAmount] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Tracker para suscribirse a contactos
  const { contacts, isLoadingContacts } = useTracker(() => {
    const sub = Meteor.subscribe('contacts.userList');
    const userId = Meteor.userId();
    return {
      contacts: userId ? ContactsCollection.find({ userId }, { sort: { name: 1 } }).fetch() : [],
      isLoadingContacts: !sub.ready(),
    };
  });

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    const transferAmount = parseFloat(amount);

    if (isNaN(transferAmount) || transferAmount <= 0) return toast.error('Invalid Account');
    if (!contactId) return toast.error('You need select account');

    setIsLoading(true);
    try {
      await Meteor.callAsync('transactions.transferToContact', { contactId, amount: transferAmount });
      toast.success('Transfer successful 🚀');
      setContactId('');
      setAmount('');
      onClose();
    } catch (err) {
      toast.error(err.reason || 'Error al procesar la transferencia');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center items-center z-50">
      <div className="bg-slate-800 rounded-lg p-8 w-full max-w-md m-4 border border-cyan-400/100 relative">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-white"><X /></button>
        <div className="flex items-center mb-6">
          <ArrowRightLeft className="w-8 h-8 text-cyan-400 mr-4" />
          <h2 className="text-2xl font-bold text-white">Transfer Money</h2>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-300 mb-2">Recipient</label>
            {isLoadingContacts ? (
              <p className="text-gray-500">Loading Contacts...</p>
            ) : (
              <select
                value={contactId}
                onChange={(e) => setContactId(e.target.value)}
                className="w-full bg-slate-700 border border-slate-600 rounded-md p-3 text-white"
                disabled={isLoading}
                required
              >
                <option value="">Select a contact</option>
                {contacts.map(contact => (
                  <option key={contact._id} value={contact._id}>
                    {/**aqui definimos lo que el user ve en la lista despegable del select*/}
                    {contact.name} ({contact.email})
                  </option>
                ))}
              </select>
            )}
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-300 mb-2">Amount to transfer</label>
            <input
              type="text"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              step="0.01"
              className="w-full bg-slate-700 border border-slate-600 rounded-md p-3 text-white"
              disabled={isLoading}
              required
            />
          </div>
          <button
            type="submit"
            disabled={isLoading || isLoadingContacts}
            className="w-full bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-3 px-4 rounded-md"
          >
            {isLoading ? 'Processing...' : 'Confirm Transfer'}
          </button>
        </form>
      </div>
    </div>
  );
};
