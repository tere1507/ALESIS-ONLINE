import { Meteor } from 'meteor/meteor';
import { Accounts } from 'meteor/accounts-base';
import { check } from 'meteor/check';

if (Meteor.isServer) {
  // Método del servidor para la creación de usuarios con datos de perfil
  Accounts.onCreateUser((options, user) => {
    const customizedUser = { ...user };

    // Asignar el nombre de usuario y el saldo inicial
    if (options.username) {
      customizedUser.username = options.username;

      customizedUser.profile = {
        ...options.profile,
        balance: 0,
      }

      }
    
    // Devolver el objeto de usuario modificado
    return customizedUser;
  });


// Desactiva validación de username único
Accounts.validateNewUser((user) => {
  // Solo forzar que el email sea único
  if (user.emails && user.emails.length > 0) {
    const email = user.emails[0].address;
    const existingUser = Accounts.findUserByEmail(email);
    if (existingUser) {
      throw new Meteor.Error(403, "El correo ya está en uso");
    }
  }

  // Permitir usernames repetidos
  return true;
});


  // Método para el usuario para solicitar un cambio de correo electronico
  Meteor.methods({
    'users.updateEmail': async function(newEmail) {
      if (!this.userId) {
        throw new Meteor.Error('not-authorized', 'You must logged in to make this function.');
      }
      check(newEmail, String);
      
      await Accounts.addEmailAsync(this.userId, newEmail);
      // Opcionalmente, puedes enviar un correo de verificación.
    }
  });
}