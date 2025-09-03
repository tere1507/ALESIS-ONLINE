import React from 'react';
import { useTracker } from 'meteor/react-meteor-data';
import { ContactsCollection } from '/imports/api/contacts/contacts';

export const ContactList = () => {
  const { contacts, isLoading } = useTracker(() => {
    const sub = Meteor.subscribe('contacts.userList');
    return {
      contacts: ContactsCollection.find({}, { sort: { createdAt: -1 } }).fetch(),
      isLoading: !sub.ready()
    };
  });

  if (isLoading) return <p className="text-gray-400">Loading contacts...</p>;

  return (
    <div className="grid gap-4"> {/**grid-> los element hijos se van a organizar como un a cuadricula (rows/columns) / gap es el espacio que tienen estre ellos */} 
      {contacts.map(contact => (
        <div key={contact._id} className="bg-slate-700 rounded-lg p-4 flex items-center justify-between">
          <div className="flex items-center gap-3"> {/**flex->los elementos hijos se colocaran en una sola fila cada hijo del elemento*/}
            <img src={contact.photoUrl} alt={contact.name} className="w-12 h-12 rounded-full border border-cyan-400" />
            <div>
              <p className="text-white font-bold">{contact.name}</p>
              <p className="text-gray-400 text-sm">{contact.email}</p>
              <p className="text-green-400 text-sm">Balance: ${contact.balance.toFixed(2)}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
