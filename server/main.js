import { Meteor } from 'meteor/meteor';
import { Accounts } from 'meteor/accounts-base';
import '../imports/api/transactions/transactions.js';
import '../imports/api/users/users.js';
import '../imports/api/contacts/contacts.js';

Meteor.startup(async () => {
  // Configura el reset URL SIN hash y con query param ?token=
  Accounts.urls.resetPassword = (token) =>
    Meteor.absoluteUrl(`reset-password?token=${encodeURIComponent(token)}`);

  Accounts.emailTemplates.siteName = 'Alesis Wallet';
  Accounts.emailTemplates.from = 'Alesis Wallet <no-reply@alesiswallet.com>';

  Accounts.emailTemplates.resetPassword.subject = () =>
    'Restablecer tu contraseña de Alesis Wallet';

  // El `url` ya viene del Accounts.urls.resetPassword anterior, sin '#'
  Accounts.emailTemplates.resetPassword.html = (user, url) => {
    return `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #ddd; border-radius: 8px;">
        <h2 style="color: #333;">Restablecer tu Contraseña</h2>
        <p>Hola ${user.username || (user.emails && user.emails[0]?.address) || 'usuario'},</p>
        <p>Hemos recibido una solicitud para restablecer la contraseña de tu cuenta. Por favor, haz clic en el botón de abajo para continuar:</p>
        <div style="text-align: center; margin: 20px 0;">
          <a href="${url}" style="background-color: #22d3ee; color: white; padding: 15px 25px; text-decoration: none; border-radius: 5px; font-weight: bold;">
            Restablecer Contraseña
          </a>
        </div>
        <p>Si no solicitaste un restablecimiento de contraseña, ignora este correo. Tu contraseña no cambiará.</p>
        <p>Gracias,</p>
        <p>El equipo de Alesis Wallet</p>
      </div>
    `;
  };
});
