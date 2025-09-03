import { Mongo } from 'meteor/mongo';
import { Meteor } from 'meteor/meteor';
import { check } from 'meteor/check';
import { ContactsCollection } from '../contacts/contacts';

export const TransactionsCollection = new Mongo.Collection('transactions');

if (Meteor.isServer) {
  Meteor.methods({
    'transactions.transferToContact': async function ({ contactId, amount }) {
      if (!this.userId) throw new Meteor.Error('not-authorized');

      check(contactId, String);
      check(amount, Number);
      if (amount <= 0) throw new Meteor.Error('invalid-amount', 'ivalid amount');

      const contact = await ContactsCollection.findOneAsync({ _id: contactId, userId: this.userId });
      if (!contact) throw new Meteor.Error('contact-not-found', 'El contacto no existe');

      const sender = await Meteor.users.findOneAsync({ _id: this.userId });
      const senderBalance = sender.profile?.balance || 0;
      if (senderBalance < amount) throw new Meteor.Error('insufficient-funds', 'Saldo insuficiente');

      // Actualizar saldo del emisor
      await Meteor.users.updateAsync(
        { _id: sender._id },
        { $inc: { 'profile.balance': -amount } }
      );

      // Actualizar saldo del contacto
      await ContactsCollection.updateAsync(
        { _id: contactId },
        { $inc: { balance: amount } }
      );

      // Registrar transacciones
      await TransactionsCollection.insertAsync({
        type: 'transfer_out',
        amount: -amount,
        userId: sender._id,
        recipientName: contact.name,
        recipientEmail: contact.email,
        createdAt: new Date(),
        description: `Transfer to ${contact.name}`
      });

      //este bloque de codigo nos muestra quien envio el dinero.
      // await TransactionsCollection.insertAsync({
      //   type: 'transfer_in',
      //   amount,
      //   userId: sender._id, // opcional
      //   contactId: contact._id,
      //   createdAt: new Date(),
      //   description: `Received from ${sender.username}`
      // });

      return { success: true };
    },

    'transactions.deposit': async function ({ amount }) {
      if (!this.userId) throw new Meteor.Error('not-authorized');
      check(amount, Number);
      if (amount <= 0) throw new Meteor.Error('invalid-amount', 'Monto debe ser mayor a cero');

      const user = await Meteor.users.findOneAsync({ _id: this.userId });
      const newBalance = (user.profile?.balance || 0) + amount;

      await Meteor.users.updateAsync(
        { _id: this.userId },
        { $set: { 'profile.balance': newBalance } }
      );

      await TransactionsCollection.insertAsync({
        type: 'deposit',
        amount,
        userId: this.userId,
        createdAt: new Date(),
        description: 'Depósito a la wallet'
      });

      return { success: true, newBalance };
    }
  });

  Meteor.publish('transactions.history', function () {
    if (!this.userId) return this.ready();
    return TransactionsCollection.find({ userId: this.userId });
  });
}
