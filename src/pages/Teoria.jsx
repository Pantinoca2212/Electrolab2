import { useState } from 'react';
import useStore from '../store/useStore';
import { CheckCircle2, Circle } from 'lucide-react';

// Ilustraciones SVG para cada componente
const getBateriaIlustracion = () => (
  <svg viewBox="0 0 100 140" className="w-16 h-24">
    <rect x="25" y="20" width="50" height="80" rx="5" fill="#FF6B6B" stroke="#8B0000" strokeWidth="2"/>
    <rect x="35" y="10" width="10" height="15" fill="#8B0000"/>
    <rect x="55" y="10" width="10" height="15" fill="#8B0000"/>
    <text x="50" y="70" textAnchor="middle" fontSize="28" fontWeight="bold" fill="white">+</text>
    <text x="50" y="110" textAnchor="middle" fontSize="24" fontWeight="bold" fill="#FF6B6B">−</text>
  </svg>
);

const getLedIlustracion = () => (
  <svg viewBox="0 0 100 140" className="w-16 h-24">
    <circle cx="50" cy="40" r="22" fill="#FFD93D" stroke="#FFA500" strokeWidth="2"/>
    <circle cx="50" cy="40" r="15" fill="#FFFF66" opacity="0.6"/>
    <line x1="50" y1="65" x2="40" y2="130" stroke="#333" strokeWidth="3"/>
    <line x1="50" y1="65" x2="60" y2="130" stroke="#333" strokeWidth="3"/>
    <circle cx="40" cy="135" r="3" fill="#666"/>
    <circle cx="60" cy="135" r="3" fill="#666"/>
  </svg>
);

const getResistenciaIlustracion = () => (
  <svg viewBox="0 0 100 140" className="w-16 h-24">
    <line x1="20" y1="60" x2="30" y2="60" stroke="#6BCB77" strokeWidth="3"/>
    <rect x="30" y="50" width="40" height="20" fill="none" stroke="#6BCB77" strokeWidth="3"/>
    <line x1="70" y1="60" x2="80" y2="60" stroke="#6BCB77" strokeWidth="3"/>
    <circle cx="20" cy="60" r="4" fill="#333"/>
    <circle cx="80" cy="60" r="4" fill="#333"/>
    <path d="M 35 75 L 45 85 L 55 75 L 65 85" stroke="#6BCB77" strokeWidth="2" fill="none"/>
  </svg>
);

const getSwitchIlustracion = () => (
  <svg viewBox="0 0 100 140" className="w-16 h-24">
    <rect x="20" y="50" width="60" height="35" rx="8" fill="#4D96FF" stroke="#003D99" strokeWidth="2"/>
    <circle cx="30" cy="67" r="8" fill="#003D99"/>
    <circle cx="70" cy="67" r="8" fill="#003D99"/>
    <line x1="30" y1="67" x2="55" y2="55" stroke="#FFD93D" strokeWidth="3"/>
    <text x="50" y="120" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#4D96FF">ON/OFF</text>
  </svg>
);

const getCableIlustracion = () => (
  <svg viewBox="0 0 100 140" className="w-16 h-24">
    <path d="M 20 50 Q 50 20 80 50 Q 50 80 20 110" stroke="#DAA520" strokeWidth="8" fill="none" strokeLinecap="round"/>
    <circle cx="20" cy="50" r="5" fill="#333"/>
    <circle cx="80" cy="50" r="5" fill="#333"/>
    <circle cx="20" cy="110" r="5" fill="#333"/>
    <circle cx="80" cy="110" r="5" fill="#333"/>
  </svg>
);

const getCapacitorIlustracion = () => (
  <svg viewBox="0 0 100 140" className="w-16 h-24">
    <line x1="20" y1="60" x2="35" y2="60" stroke="#FF6584" strokeWidth="3"/>
    <line x1="35" y1="45" x2="35" y2="75" stroke="#FF6584" strokeWidth="4"/>
    <line x1="65" y1="45" x2="65" y2="75" stroke="#FF6584" strokeWidth="4"/>
    <line x1="65" y1="60" x2="80" y2="60" stroke="#FF6584" strokeWidth="3"/>
    <circle cx="20" cy="60" r="3" fill="#333"/>
    <circle cx="80" cy="60" r="3" fill="#333"/>
    <text x="50" y="120" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#FF6584">Capacitor</text>
  </svg>
);

const getDiodoIlustracion = () => (
  <svg viewBox="0 0 100 140" className="w-16 h-24">
    <line x1="20" y1="60" x2="40" y2="60" stroke="#A78BFA" strokeWidth="3"/>
    <polygon points="40,45 40,75 65,60" fill="#A78BFA" stroke="#6B21A8" strokeWidth="2"/>
    <line x1="65" y1="45" x2="65" y2="75" stroke="#6B21A8" strokeWidth="3"/>
    <line x1="65" y1="60" x2="80" y2="60" stroke="#A78BFA" strokeWidth="3"/>
    <circle cx="20" cy="60" r="3" fill="#333"/>
    <circle cx="80" cy="60" r="3" fill="#333"/>
  </svg>
);

const getMotorIlustracion = () => (
  <svg viewBox="0 0 100 140" className="w-16 h-24">
    <circle cx="50" cy="50" r="25" fill="#A78BFA" stroke="#6B21A8" strokeWidth="2"/>
    <circle cx="50" cy="50" r="15" fill="#E9D5FF"/>
    <g transform="rotate(45 50 50)">
      <path d="M 50 25 L 55 45 L 50 50 L 45 45 Z" fill="#6B21A8"/>
    </g>
    <text x="50" y="110" textAnchor="middle" fontSize="20" fontWeight="bold" fill="#A78BFA">M</text>
  </svg>
);

const getBuzzerIlustracion = () => (
  <svg viewBox="0 0 100 140" className="w-16 h-24">
    <circle cx="50" cy="50" r="22" fill="#FF6584" stroke="#C2185B" strokeWidth="2"/>
    <circle cx="50" cy="50" r="15" fill="#FFB3C1"/>
    <path d="M 50 35 Q 55 40 50 50 Q 45 40 50 35" fill="#C2185B"/>
    <path d="M 35 50 L 25 50" stroke="#333" strokeWidth="2"/>
    <path d="M 65 50 L 75 50" stroke="#333" strokeWidth="2"/>
    <text x="50" y="110" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#FF6584">BUZZER</text>
  </svg>
);

const getFotoresistenciaIlustracion = () => (
  <svg viewBox="0 0 100 140" className="w-16 h-24">
    <circle cx="50" cy="50" r="20" fill="#F4A460" stroke="#D2691E" strokeWidth="2"/>
    <circle cx="50" cy="50" r="12" fill="#FFD700"/>
    <path d="M 65 35 L 75 25" stroke="#FFD700" strokeWidth="3" strokeLinecap="round"/>
    <path d="M 70 30 L 80 20" stroke="#FFD700" strokeWidth="3" strokeLinecap="round"/>
    <line x1="30" y1="50" x2="20" y2="50" stroke="#333" strokeWidth="2"/>
    <line x1="70" y1="50" x2="80" y2="50" stroke="#333" strokeWidth="2"/>
    <text x="50" y="110" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#F4A460">LDR</text>
  </svg>
);

const COMPONENTS = [
  {
    id: 'bateria',
    nombre: 'Batería',
    tipo: 'básico',
    descripcion: 'Proporciona energía eléctrica al circuito',
    ilustracion: getBateriaIlustracion,
    voltaje: '1.5V, 3V, 9V, 12V',
    aplicaciones: ['Fuente de poder', 'Proporciona corriente continua'],
    curiosidad: 'Una batería tiene un polo positivo (+) y uno negativo (-)',
  },
  {
    id: 'led',
    nombre: 'LED (Diodo Emisor de Luz)',
    tipo: 'básico',
    descripcion: 'Emite luz cuando pasa corriente a través de él',
    ilustracion: getLedIlustracion,
    voltaje: 'Típicamente 2V',
    aplicaciones: ['Indicador visual', 'Iluminación', 'Señalización'],
    curiosidad: 'Necesita una resistencia en serie para no quemarse. El lado largo es el positivo.',
  },
  {
    id: 'resistencia',
    nombre: 'Resistencia',
    tipo: 'básico',
    descripcion: 'Limita la corriente y disipa energía en forma de calor',
    ilustracion: getResistenciaIlustracion,
    voltaje: 'Sin límite de voltaje',
    aplicaciones: ['Proteger componentes', 'Ajustar brillo de LED', 'Dividir voltajes'],
    curiosidad: 'Se mide en ohmios (Ω). Colores en la resistencia indican su valor.',
  },
  {
    id: 'switch',
    nombre: 'Interruptor (Switch)',
    tipo: 'básico',
    descripcion: 'Abre o cierra el circuito para permitir o detener el flujo de corriente',
    ilustracion: getSwitchIlustracion,
    voltaje: 'Varía según el tipo',
    aplicaciones: ['Control ON/OFF', 'Seleccionar caminos del circuito'],
    curiosidad: 'En abierto el circuito se detiene. En cerrado fluye la corriente.',
  },
  {
    id: 'cable',
    nombre: 'Cable Conductor',
    tipo: 'básico',
    descripcion: 'Transporta la corriente eléctrica entre componentes',
    ilustracion: getCableIlustracion,
    voltaje: 'Sin límite',
    aplicaciones: ['Conectar componentes', 'Completar circuitos'],
    curiosidad: 'Generalmente son de cobre, que es un excelente conductor.',
  },
  {
    id: 'capacitor',
    nombre: 'Capacitor',
    tipo: 'intermedio',
    descripcion: 'Almacena energía eléctrica en forma de carga',
    ilustracion: getCapacitorIlustracion,
    voltaje: 'Varía según tipo',
    aplicaciones: ['Almacenar energía', 'Filtrar ruido', 'Crear retrasos'],
    curiosidad: 'Se mide en Faradios (F). Microfáradios (µF) es lo más común.',
  },
  {
    id: 'diodo',
    nombre: 'Diodo',
    tipo: 'intermedio',
    descripcion: 'Permite que la corriente fluya en una sola dirección',
    ilustracion: getDiodoIlustracion,
    voltaje: 'Típicamente 0.7V de caída',
    aplicaciones: ['Proteger circuitos', 'Rectificar corriente', 'Prevenir inversión de polaridad'],
    curiosidad: 'Es como una válvula unidireccional para la electricidad.',
  },
  {
    id: 'motor',
    nombre: 'Motor Eléctrico',
    tipo: 'intermedio',
    descripcion: 'Convierte energía eléctrica en movimiento mecánico',
    ilustracion: getMotorIlustracion,
    voltaje: '3V a 12V típicamente',
    aplicaciones: ['Crear movimiento', 'Proyectos robotizados', 'Mecanismos'],
    curiosidad: 'Dibuja mucha más corriente que un LED, por eso necesita baterías más potentes.',
  },
  {
    id: 'buzzer',
    nombre: 'Buzzer (Timbre)',
    tipo: 'intermedio',
    descripcion: 'Produce sonido cuando pasa corriente a través de él',
    ilustracion: getBuzzerIlustracion,
    voltaje: '3V a 12V típicamente',
    aplicaciones: ['Alarmas sonoras', 'Notificaciones', 'Señales de alerta'],
    curiosidad: 'Es como un pequeño altavoz que genera un sonido continuo o intermitente.',
  },
  {
    id: 'fotoresistencia',
    nombre: 'Fotoresistencia (LDR)',
    tipo: 'intermedio',
    descripcion: 'Cambia su resistencia según la cantidad de luz que recibe',
    ilustracion: getFotoresistenciaIlustracion,
    voltaje: 'Sin límite',
    aplicaciones: ['Detectar luz', 'Activar circuitos automáticamente', 'Sensores de oscuridad'],
    curiosidad: 'LDR significa "Light Dependent Resistor". Con luz brilla, en oscuridad aumenta su resistencia.',
  },
];

export default function Teoria() {
  const { theoryCompleted, completeTheory } = useStore();
  const [expandedId, setExpandedId] = useState(null);

  const handleComplete = (componentId) => {
    completeTheory(componentId);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 pt-8 pb-16">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-white mb-2">Teoría de Componentes Eléctricos</h1>
          <p className="text-blue-200">
            Aprende cómo funciona cada componente. Haz click para expandir y marca como completado.
          </p>
        </div>

        {/* Componentes */}
        <div className="space-y-4">
          {COMPONENTS.map((component) => {
            const isCompleted = theoryCompleted.includes(component.id);
            return (
              <div
                key={component.id}
                className="bg-white/10 backdrop-blur border border-white/20 rounded-xl overflow-hidden hover:border-white/40 transition"
              >
                {/* Header Expandible */}
                <button
                  onClick={() => setExpandedId(expandedId === component.id ? null : component.id)}
                  className="w-full px-6 py-4 flex items-center justify-between hover:bg-white/5 transition"
                >
                  <div className="flex items-center gap-4 text-left flex-1">
                    <div className="flex-shrink-0">
                      {component.ilustracion()}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white">{component.nombre}</h3>
                      <p className="text-blue-200 text-sm">{component.descripcion}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      component.tipo === 'básico'
                        ? 'bg-green-500/30 text-green-200'
                        : 'bg-purple-500/30 text-purple-200'
                    }`}>
                      {component.tipo}
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleComplete(component.id);
                      }}
                      className="ml-2"
                    >
                      {isCompleted ? (
                        <CheckCircle2 className="w-6 h-6 text-green-400" />
                      ) : (
                        <Circle className="w-6 h-6 text-gray-400" />
                      )}
                    </button>
                  </div>
                </button>

                {/* Contenido Expandido */}
                {expandedId === component.id && (
                  <div className="px-6 py-6 border-t border-white/20 bg-white/5">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="text-sm font-semibold text-blue-300 mb-2">VOLTAJE TÍPICO</h4>
                        <p className="text-white mb-4">{component.voltaje}</p>

                        <h4 className="text-sm font-semibold text-blue-300 mb-2">SÍMBOLO EN CIRCUITO</h4>
                        <p className="text-4xl mb-4">{component.simbolo}</p>
                      </div>

                      <div>
                        <h4 className="text-sm font-semibold text-blue-300 mb-2">APLICACIONES</h4>
                        <ul className="space-y-2 mb-4">
                          {component.aplicaciones.map((app, idx) => (
                            <li key={idx} className="text-white flex items-start gap-2">
                              <span className="text-yellow-300 mt-1">•</span>
                              <span>{app}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-4 p-4 bg-yellow-500/20 border border-yellow-500/50 rounded-lg">
                      <p className="text-yellow-100">
                        <span className="font-bold">💡 Dato Curioso:</span> {component.curiosidad}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Stats */}
        <div className="mt-12 bg-white/10 backdrop-blur border border-white/20 rounded-xl p-6 text-center">
          <p className="text-blue-200">Has aprendido sobre</p>
          <p className="text-4xl font-bold text-white">{theoryCompleted.length}/{COMPONENTS.length}</p>
          <p className="text-blue-200">componentes eléctricos</p>
          {theoryCompleted.length === COMPONENTS.length && (
            <p className="text-green-300 font-bold mt-2">¡Excelente! ¡Ya conoces todos los componentes!</p>
          )}
        </div>
      </div>
    </div>
  );
}
