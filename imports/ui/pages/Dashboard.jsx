import React from 'react';
import { useTracker } from 'meteor/react-meteor-data';
import { Meteor } from 'meteor/meteor';
import { ArrowRightLeft, Landmark, History, PiggyBank } from 'lucide-react';
import { toast } from "react-toastify";
import { MatrixBackground } from '../components/MatrixBackground';

// Componente para las tarjetas de categorías
const ActionCard = ({ icon, title, description, onClick }) => (
    <div
        onClick={onClick}
        className="bg-slate-800/80 backdrop-blur-sm border border-cyan-400/20 rounded-lg p-6 text-center cursor-pointer
                 hover:bg-slate-700/80 hover:border-cyan-400/50 transition-all duration-300 transform hover:-translate-y-1"
    >
        <div className="flex justify-center mb-4">
            {icon}
        </div>
        <h3 className="text-xl font-semibold text-white mb-2">{title}</h3>
        <p className="text-gray-400">{description}</p>
    </div>
);

export const Dashboard = ( { navigateTo, openModal } ) => {
    const user = useTracker(() => Meteor.user());
    const userLoggedIn = !!user;

    const handleActionClick = (action) => {
        if (userLoggedIn) {
            if (action === 'transfer' || action === 'deposit') {
                openModal(action);
            } else if (action === 'history') {
                navigateTo('history');
            } else if (action === 'soon') {
                toast.info('¡Esta funcionalidad estará disponible muy pronto!');
            }
        } else {
            navigateTo('login');
        }
    };
    
    const iconProps = { className: "w-12 h-12 text-cyan-400", strokeWidth: 1.5 };

    return (
        <div className="relative w-full min-h-screen flex flex-col items-center justify-center p-4 sm:p-8">
            
          {/* Fondo Matrix */}
           <div className="absolute inset-0 z-0">
            <MatrixBackground />
          </div>

            <div className="z-10 text-center w-full max-w-4xl mx-auto">
                {userLoggedIn ? (
                    <div className="mb-12">
                        <h1 className="text-4xl sm:text-5xl font-bold text-white">
                            Bienvenido, <span className="text-cyan-400">{user.profile?.name || 'Usuario' }</span>
                        </h1>
                        <p className="text-2xl text-gray-300 mt-4">
                            Tu saldo: <span className="font-mono">${user.profile?.balance?.toFixed(2) || '0.00'}</span>
                        </p>
                    </div>
                ) : (
                    <div className="mb-12">
                        <h1 className="text-4xl sm:text-5xl font-bold text-white">
                            Bienvenido a <span className="text-cyan-400">Alesis Wallet</span>
                        </h1>
                        <p className="text-lg text-gray-300 mt-4">
                            La billetera digital del futuro. Segura, rápida y confiable.
                        </p>
                        <p className="text-md text-gray-400 mt-1">
                            Inicia sesión para gestionar tus finanzas.
                        </p>
                    </div>
                )}
                
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    <ActionCard 
                        icon={<ArrowRightLeft {...iconProps} />} 
                        title="Transferir"
                        description="Envía dinero a tus contactos de forma instantánea."
                        onClick={() => handleActionClick('transfer')}
                    />
                    <ActionCard 
                        icon={<Landmark {...iconProps} />} 
                        title="Ingresar"
                        description="Añade fondos a tu wallet desde tu banco."
                        onClick={() => handleActionClick('deposit')}
                    />
                    <ActionCard 
                        icon={<History {...iconProps} />} 
                        title="Movimientos"
                        description="Consulta tu historial completo de transacciones."
                        onClick={() => handleActionClick('history')}
                    />
                    <ActionCard 
                        icon={<PiggyBank {...iconProps} />} 
                        title="Próximamente"
                        description="Nuevas funcionalidades de ahorro e inversión."
                        onClick={() => handleActionClick('soon')}
                    />
                </div>
            </div>
        </div>
    );
};