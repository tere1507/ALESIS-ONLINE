import React from 'react';
import { useTracker } from 'meteor/react-meteor-data';
import { ContactsCollection } from '/imports/api/contacts/contacts';
import { toast } from 'react-toastify';
import { X, Edit } from 'lucide-react';
import { Meteor } from 'meteor/meteor';

export const ContactsDashboard = () => {
  const { contacts, isLoading } = useTracker(() => {
    const sub = Meteor.subscribe('contacts.userList');
    const userId = Meteor.userId();
    return {
      contacts: userId ? ContactsCollection.find({ userId }, { sort: { createdAt: -1 } }).fetch() : [],
      isLoading: !sub.ready(),
    };
  });

  const handleDelete = async (id) => {
    if (!confirm('¿Are you sure you want to delete this contact?')) return;
    try {
      await Meteor.callAsync('contacts.remove', id);
      toast.success('Contact was deleted ✅');
    } catch (err) {
      toast.error(err.reason || 'Error to be deleted');
    }
  };

  if (isLoading) return <p className="text-gray-400">Loading Contacts...</p>;

  return (
    <div className="grid gap-4">
      {contacts.map(contact => (
        <div key={contact._id} className="bg-slate-700 rounded-lg p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src={contact.photoUrl}
              alt={contact.name}
              className="w-12 h-12 rounded-full border border-cyan-400"
            />
            <div>
              <p className="text-white font-bold">{contact.name}</p>
              <p className="text-gray-400 text-sm">{contact.email}</p>
              <p className="text-green-400 text-sm">Balance: €{contact.balance.toFixed(2)}</p>
            </div>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => toast.info('Edit function not implemented')}
              className="text-yellow-400 hover:text-yellow-300"
            >
              <Edit />
            </button>
            <button
              onClick={() => handleDelete(contact._id)}
              className="text-red-500 hover:text-red-400"
            >
              <X />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};
