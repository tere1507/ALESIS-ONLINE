import { Mongo } from 'meteor/mongo';
import { Meteor } from 'meteor/meteor';
import { check } from 'meteor/check';

export const ContactsCollection = new Mongo.Collection('contacts');

if (Meteor.isServer) {
  // Publicación de contactos del usuario
  Meteor.publish('contacts.userList', function () {
    if (!this.userId) return this.ready();
    return ContactsCollection.find({ userId: this.userId });
  });
}

Meteor.methods({
  'contacts.insert': async function ({ name, email, address, photoUrl }) {
    if (!this.userId) throw new Meteor.Error("not-authorized");

    check(name, String);
    check(email, String);
    check(address, String);
    check(photoUrl, String);

    return await ContactsCollection.insertAsync({
      userId: this.userId,
      name,
      email,
      address,
      photoUrl,
      balance: 0,
      createdAt: new Date(),
    });
  },

  'contacts.remove': async function (contactId) {
    check(contactId, String);
    if (!this.userId) throw new Meteor.Error("not-authorized");

    const contact = await ContactsCollection.findOneAsync({ _id: contactId, userId: this.userId });
    if (!contact) throw new Meteor.Error('not-found', 'Contacto no encontrado');

    return await ContactsCollection.removeAsync({ _id: contactId });
  },

  'contacts.update': async function ({ contactId, name, email, address, photoUrl }) {
    check(contactId, String);
    check(name, String);
    check(email, String);
    check(address, String);
    check(photoUrl, String);
    if (!this.userId) throw new Meteor.Error("not-authorized");

    const contact = await ContactsCollection.findOneAsync({ _id: contactId, userId: this.userId });
    if (!contact) throw new Meteor.Error('not-found', 'Contacto no encontrado');

    return await ContactsCollection.updateAsync(
      { _id: contactId },
      { $set: { name, email, address, photoUrl } }
    );
  },

  'contacts.updateBalance': async function ({ contactId, amount }) {
    check(contactId, String);
    check(amount, Number);
    return await ContactsCollection.updateAsync(
      { _id: contactId },
      { $inc: { balance: amount } }
    );
  }
});
