import { useState } from 'react';
import useStore from '../store/useStore';
import { CheckCircle2, Circle, ChevronDown, ChevronUp, Eye } from 'lucide-react';
import DiagramaModal from '../components/DiagramaModal';
import {
  // Proyecto 1
  Paso1Ilustracion,
  Paso2Ilustracion,
  Paso3Ilustracion,
  Paso4Ilustracion,
  Paso5Ilustracion,
  Paso6Ilustracion,
  // Proyecto 2
  P2Paso1,
  P2Paso2,
  P2Paso3,
  P2Paso4,
  P2Paso5,
  P2Paso6,
  // Proyecto 3
  P3Paso1,
  P3Paso2,
  P3Paso3,
  P3Paso4,
  P3Paso5,
  P3Paso6,
  // Proyecto 4
  P4Paso1,
  P4Paso2,
  P4Paso3,
  P4Paso4,
  P4Paso5,
  P4Paso6,
  // Proyecto 5
  P5Paso1,
  P5Paso2,
  P5Paso3,
  P5Paso4,
  P5Paso5,
  P5Paso6,
  P5Paso7,
  // Proyecto 6
  P6Paso1,
  P6Paso2,
  P6Paso3,
  P6Paso4,
  P6Paso5,
  P6Paso6,
  P6Paso7,
  P6Paso8,
  // Proyecto 7
  P7Paso1,
  P7Paso2,
  P7Paso3,
  P7Paso4,
  P7Paso5,
  P7Paso6,
  P7Paso7,
  P7Paso8,
  // Proyecto 8
  P8Paso1,
  P8Paso2,
  P8Paso3,
  P8Paso4,
  P8Paso5,
  P8Paso6,
  P8Paso7,
  P8Paso8,
  // Proyecto 9
  P9Paso1,
  P9Paso2,
  P9Paso3,
  P9Paso4,
  P9Paso5,
  P9Paso6,
  P9Paso7,
  P9Paso8,
} from '../components/ProyectoIlustraciones';

const PROYECTOS = [
  {
    id: 1,
    nombre: 'Linterna Simple con LED',
    dificultad: '⭐',
    descripcion: 'Tu primer circuito: enciende un LED con una batería',
    componentes: ['Batería 3V', 'LED', 'Resistencia 220Ω', 'Cables'],
    pasos: [
      'Toma la batería como punto de partida',
      'Conecta un cable al polo positivo de la batería',
      'Conecta una resistencia al cable (para proteger el LED)',
      'Conecta el LED después de la resistencia',
      'Cierra el circuito: conecta el otro extremo del LED al polo negativo de la batería',
      '¡Tu LED debería brillar!',
    ],
    conceptos: ['Circuito completo', 'Flujo de corriente', 'Protección con resistencia'],
    tiempoEstimado: '10 minutos',
  },
  {
    id: 2,
    nombre: 'Control de Brillo con Switch',
    dificultad: '⭐⭐',
    descripcion: 'Aprende a controlar un circuito con un interruptor',
    componentes: ['Batería 3V', 'LED', 'Resistencia 220Ω', 'Switch', 'Cables'],
    pasos: [
      'Repite el circuito anterior (LED con resistencia)',
      'Antes de cerrar el circuito al polo negativo, inserta un switch',
      'Cuando el switch está "abierto", no hay flujo de corriente',
      'Cuando está "cerrado", el LED se enciende',
      'Presiona el switch varias veces para ver el efecto',
    ],
    conceptos: ['Control ON/OFF', 'Interruptores', 'Circuitos abiertos y cerrados'],
    tiempoEstimado: '15 minutos',
  },
  {
    id: 3,
    nombre: 'Dos LEDs en Serie',
    dificultad: '⭐⭐',
    descripcion: 'Conecta múltiples componentes en línea',
    componentes: ['Batería 3V', 'LED x2', 'Resistencia 470Ω', 'Cables'],
    pasos: [
      'Comenzamos con la batería',
      'Conecta una resistencia (ahora más grande para dos LEDs)',
      'Conecta el primer LED',
      'Conecta el segundo LED DESPUÉS del primero (en serie)',
      'Cierra el circuito al polo negativo de la batería',
      'Observa: los dos LEDs brillan, pero más débilmente que uno solo',
    ],
    conceptos: ['Conexión en serie', 'Voltaje compartido', 'Caída de voltaje'],
    tiempoEstimado: '15 minutos',
  },
  {
    id: 4,
    nombre: 'Motor Simple',
    dificultad: '⭐⭐',
    descripcion: 'Haz que algo gire: controla un pequeño motor',
    componentes: ['Batería 3V', 'Motor eléctrico pequeño', 'Switch', 'Cables'],
    pasos: [
      'Los motores necesitan más corriente que un LED, así que usamos batería directa',
      'Conecta un cable desde el polo positivo de la batería',
      'Conecta el switch en el camino',
      'Conecta el switch al motor',
      'Completa el circuito conectando el motor al polo negativo',
      'Presiona el switch y observa el motor girar',
      '¿Qué pasa si inviertes los cables? ¡Gira al revés!',
    ],
    conceptos: ['Motores eléctricos', 'Consumo de corriente', 'Inversión de polaridad'],
    tiempoEstimado: '20 minutos',
  },
  {
    id: 5,
    nombre: 'Circuito con Buzzer (Alarma)',
    dificultad: '⭐⭐⭐',
    descripcion: 'Crea un circuito de alarma simple',
    componentes: ['Batería 3V', 'Buzzer', 'Switch', 'LED opcional', 'Cables'],
    pasos: [
      'El buzzer es como un parlante mini que produce sonido',
      'Conecta desde el polo positivo de la batería',
      'Inserta el switch (para controlar cuándo suena)',
      'Conecta el switch al buzzer',
      'Cierra el circuito desde el buzzer al polo negativo',
      'Opcionalmente: agrega un LED en paralelo para que se ilumine también',
      'Presiona el switch para activar la alarma',
    ],
    conceptos: ['Buzzer', 'Circuitos de alerta', 'Componentes en paralelo'],
    tiempoEstimado: '20 minutos',
  },
  {
    id: 6,
    nombre: 'Luz Activada por Sensor',
    dificultad: '⭐⭐⭐',
    descripcion: 'Crea un circuito que reacciona a la luz',
    componentes: ['Batería 3V', 'LED', 'Fotoresistencia (LDR)', 'Resistencia 10kΩ', 'Cables'],
    pasos: [
      'Una fotoresistencia cambia su valor según la luz que recibe',
      'Conecta la batería con una resistencia normal',
      'Conecta la fotoresistencia después',
      'Conecta el LED al final',
      'Cierra el circuito a la batería',
      'En luz brillante, el LED brilla más',
      'En oscuridad, el LED brilla menos',
      'Experimenta cubriendo la fotoresistencia con tu mano',
    ],
    conceptos: ['Fotoresistencia', 'Sensores', 'Divisor de voltaje'],
    tiempoEstimado: '25 minutos',
  },
  {
    id: 7,
    nombre: 'Sistema de Alarma Doble',
    dificultad: '⭐⭐⭐⭐',
    descripcion: 'Crea una alarma con LED y buzzer activados simultáneamente',
    componentes: ['Batería 3V', 'LED', 'Buzzer', 'Switch', 'Resistencia 220Ω', 'Cables'],
    pasos: [
      'Vamos a activar dos componentes al mismo tiempo',
      'Conecta la batería a un switch',
      'Desde el switch, crea dos caminos: uno para LED y otro para buzzer',
      'En el camino del LED, pon una resistencia para protegerlo',
      'El buzzer no necesita resistencia (lo aguanta)',
      'Ambos cierran el circuito en el polo negativo de la batería',
      'Presiona el switch: ¡LED se enciende Y buzzer suena!',
      'Esto se llama conexión en paralelo',
    ],
    conceptos: ['Paralelo', 'Múltiples componentes', 'Señales simultáneas'],
    tiempoEstimado: '25 minutos',
  },
  {
    id: 8,
    nombre: 'Control de Velocidad con Resistencia Variable',
    dificultad: '⭐⭐⭐⭐',
    descripcion: 'Ajusta la velocidad de un motor con un potenciómetro',
    componentes: ['Batería 3V', 'Motor pequeño', 'Potenciómetro/Reóstato', 'Cables'],
    pasos: [
      'Un potenciómetro es una resistencia variable que puedes ajustar',
      'Conecta la batería al potenciómetro',
      'Conecta el motor después',
      'Cierra el circuito a la batería',
      'Gira el potenciómetro lentamente',
      'Observa cómo la velocidad del motor cambia',
      'Voltaje bajo = motor lento. Voltaje alto = motor rápido',
      'Explora la velocidad intermedia también',
    ],
    conceptos: ['Potenciómetro', 'Control analógico', 'Regulación de voltaje'],
    tiempoEstimado: '20 minutos',
  },
  {
    id: 9,
    nombre: 'Linterna Inteligente (Luz según Oscuridad)',
    dificultad: '⭐⭐⭐⭐',
    descripcion: 'Crea una linterna que se enciende automáticamente cuando es de noche',
    componentes: ['Batería 3V', 'LED Blanco Brillante', 'Fotoresistencia (LDR)', 'Resistencia 10kΩ', 'Resistencia 220Ω', 'Cables'],
    pasos: [
      'Combina el sensor de luz con un LED brillante',
      'El LED se encenderá automáticamente cuando baje la luz',
      'Conecta batería, fotoresistencia y resistencia 10kΩ en serie',
      'Del punto entre fotoresistencia y resistencia, conecta el LED con protección 220Ω',
      'Cierra el circuito',
      'En luz: LED débil. En oscuridad: LED brillante',
      'Prueba cubriendo la fotoresistencia gradualmente',
      'Esta es la base de las luces automáticas de las calles',
    ],
    conceptos: ['Sensores combinados', 'Automatización', 'Divisor de voltaje avanzado'],
    tiempoEstimado: '30 minutos',
  },
];

export default function Proyectos() {
  const { projectsCompleted, completeProject } = useStore();
  const [expandedId, setExpandedId] = useState(null);
  const [diagramaAbierto, setDiagramaAbierto] = useState(null);

  // Mapeo de ilustraciones para todos los proyectos
  const mapeoIlustraciones = {
    1: {
      1: { componente: Paso1Ilustracion, titulo: 'Paso 1: Batería' },
      2: { componente: Paso2Ilustracion, titulo: 'Paso 2: Cable Positivo' },
      3: { componente: Paso3Ilustracion, titulo: 'Paso 3: Resistencia' },
      4: { componente: Paso4Ilustracion, titulo: 'Paso 4: LED' },
      5: { componente: Paso5Ilustracion, titulo: 'Paso 5: Cerrar Circuito' },
      6: { componente: Paso6Ilustracion, titulo: 'Paso 6: ¡Brilla!' },
    },
    2: {
      1: { componente: P2Paso1, titulo: 'Paso 1: Circuito Base' },
      2: { componente: P2Paso2, titulo: 'Paso 2: Agregar Switch' },
      3: { componente: P2Paso3, titulo: 'Paso 3: Resistencia y LED' },
      4: { componente: P2Paso4, titulo: 'Paso 4: Cable Negativo' },
      5: { componente: P2Paso5, titulo: 'Paso 5: Switch Abierto' },
      6: { componente: P2Paso6, titulo: 'Paso 6: Switch Cerrado' },
    },
    3: {
      1: { componente: P3Paso1, titulo: 'Paso 1: Base' },
      2: { componente: P3Paso2, titulo: 'Paso 2: Cable y Resistencia' },
      3: { componente: P3Paso3, titulo: 'Paso 3: Primer LED' },
      4: { componente: P3Paso4, titulo: 'Paso 4: Segundo LED' },
      5: { componente: P3Paso5, titulo: 'Paso 5: Cable Negro' },
      6: { componente: P3Paso6, titulo: 'Paso 6: ¡Dos LEDs Brillan!' },
    },
    4: {
      1: { componente: P4Paso1, titulo: 'Paso 1: Base' },
      2: { componente: P4Paso2, titulo: 'Paso 2: Cable Positivo' },
      3: { componente: P4Paso3, titulo: 'Paso 3: Motor Eléctrico' },
      4: { componente: P4Paso4, titulo: 'Paso 4: Switch' },
      5: { componente: P4Paso5, titulo: 'Paso 5: Cable Negro' },
      6: { componente: P4Paso6, titulo: 'Paso 6: ¡Motor Gira!' },
    },
    5: {
      1: { componente: P5Paso1, titulo: 'Paso 1: Base' },
      2: { componente: P5Paso2, titulo: 'Paso 2: Cable Positivo' },
      3: { componente: P5Paso3, titulo: 'Paso 3: Buzzer' },
      4: { componente: P5Paso4, titulo: 'Paso 4: Switch' },
      5: { componente: P5Paso5, titulo: 'Paso 5: LED Opcional' },
      6: { componente: P5Paso6, titulo: 'Paso 6: Cable Negro' },
      7: { componente: P5Paso7, titulo: 'Paso 7: ¡Alarma Activa!' },
    },
    6: {
      1: { componente: P6Paso1, titulo: 'Paso 1: Base' },
      2: { componente: P6Paso2, titulo: 'Paso 2: Cable y LDR' },
      3: { componente: P6Paso3, titulo: 'Paso 3: Resistencia 10k' },
      4: { componente: P6Paso4, titulo: 'Paso 4: LED' },
      5: { componente: P6Paso5, titulo: 'Paso 5: Cable Negro' },
      6: { componente: P6Paso6, titulo: 'Paso 6: Luz Brillante' },
      7: { componente: P6Paso7, titulo: 'Paso 7: Sin Luz' },
      8: { componente: P6Paso8, titulo: 'Paso 8: Pruébalo' },
    },
    7: {
      1: { componente: P7Paso1, titulo: 'Paso 1: Base' },
      2: { componente: P7Paso2, titulo: 'Paso 2: Cable y Switch' },
      3: { componente: P7Paso3, titulo: 'Paso 3: Primer Rama (LED)' },
      4: { componente: P7Paso4, titulo: 'Paso 4: Segunda Rama (Buzzer)' },
      5: { componente: P7Paso5, titulo: 'Paso 5: Unir las Ramas' },
      6: { componente: P7Paso6, titulo: 'Paso 6: Cable Negro' },
      7: { componente: P7Paso7, titulo: 'Paso 7: ¡Ambos Activos!' },
      8: { componente: P7Paso8, titulo: 'Paso 8: Explicación' },
    },
    8: {
      1: { componente: P8Paso1, titulo: 'Paso 1: Base' },
      2: { componente: P8Paso2, titulo: 'Paso 2: Potenciómetro' },
      3: { componente: P8Paso3, titulo: 'Paso 3: Motor' },
      4: { componente: P8Paso4, titulo: 'Paso 4: Cable Negro' },
      5: { componente: P8Paso5, titulo: 'Paso 5: Velocidad Lenta' },
      6: { componente: P8Paso6, titulo: 'Paso 6: Velocidad Media' },
      7: { componente: P8Paso7, titulo: 'Paso 7: Velocidad Máxima' },
      8: { componente: P8Paso8, titulo: 'Paso 8: Control Total' },
    },
    9: {
      1: { componente: P9Paso1, titulo: 'Paso 1: Base' },
      2: { componente: P9Paso2, titulo: 'Paso 2: LDR' },
      3: { componente: P9Paso3, titulo: 'Paso 3: Resistencia 10k' },
      4: { componente: P9Paso4, titulo: 'Paso 4: LED' },
      5: { componente: P9Paso5, titulo: 'Paso 5: Switch' },
      6: { componente: P9Paso6, titulo: 'Paso 6: Cable Negro' },
      7: { componente: P9Paso7, titulo: 'Paso 7: Modo Oscuro' },
      8: { componente: P9Paso8, titulo: 'Paso 8: Modo Claro' },
    },
  };

  const handleComplete = (projectId) => {
    completeProject(projectId);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 pt-8 pb-16">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-white mb-2">Proyectos Educativos</h1>
          <p className="text-blue-200">
            Completa estos proyectos para reforzar lo que has aprendido. Comienza por el primero.
          </p>
        </div>

        {/* Proyectos */}
        <div className="space-y-4">
          {PROYECTOS.map((proyecto) => {
            const isCompleted = projectsCompleted.includes(proyecto.id);
            const isExpanded = expandedId === proyecto.id;

            return (
              <div
                key={proyecto.id}
                className="bg-white/10 backdrop-blur border border-white/20 rounded-xl overflow-hidden hover:border-white/40 transition"
              >
                {/* Header */}
                <button
                  onClick={() => setExpandedId(isExpanded ? null : proyecto.id)}
                  className="w-full px-6 py-4 flex items-center justify-between hover:bg-white/5 transition"
                >
                  <div className="flex items-center gap-4 text-left flex-1">
                    <span className="text-3xl">{proyecto.dificultad}</span>
                    <div>
                      <h3 className="text-xl font-bold text-white">{proyecto.nombre}</h3>
                      <p className="text-blue-200 text-sm">{proyecto.descripcion}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleComplete(proyecto.id);
                      }}
                      className="ml-2"
                    >
                      {isCompleted ? (
                        <CheckCircle2 className="w-6 h-6 text-green-400" />
                      ) : (
                        <Circle className="w-6 h-6 text-gray-400" />
                      )}
                    </button>
                    {isExpanded ? (
                      <ChevronUp className="w-5 h-5 text-blue-300" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-blue-300" />
                    )}
                  </div>
                </button>

                {/* Contenido Expandido */}
                {isExpanded && (
                  <div className="px-6 py-6 border-t border-white/20 bg-white/5 space-y-6">
                    {/* Componentes Necesarios */}
                    <div>
                      <h4 className="text-sm font-semibold text-blue-300 mb-3">🔧 COMPONENTES NECESARIOS</h4>
                      <div className="flex flex-wrap gap-2">
                        {proyecto.componentes.map((comp, idx) => (
                          <span
                            key={idx}
                            className="px-3 py-1 bg-white/10 border border-white/20 rounded-full text-sm text-white"
                          >
                            {comp}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Pasos */}
                    <div>
                      <h4 className="text-sm font-semibold text-blue-300 mb-3">📋 PASOS</h4>
                      <ol className="space-y-3">
                        {proyecto.pasos.map((paso, idx) => (
                          <li key={idx} className="flex gap-3 items-start">
                            <span className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center text-white text-xs font-bold mt-0.5">
                              {idx + 1}
                            </span>
                            <div className="flex-1">
                              <span className="text-white">{paso}</span>
                              {/* Botón Ver Diagrama para todos los proyectos */}
                              {mapeoIlustraciones[proyecto.id] && (
                                <button
                                  onClick={() => setDiagramaAbierto({ paso: idx + 1, proyecto: proyecto.id })}
                                  className="ml-3 mt-2 inline-flex items-center gap-2 px-3 py-1 bg-blue-500/30 hover:bg-blue-500/50 border border-blue-400 rounded text-blue-200 text-xs font-semibold transition"
                                >
                                  <Eye size={14} />
                                  Ver Diagrama
                                </button>
                              )}
                            </div>
                          </li>
                        ))}
                      </ol>
                    </div>

                    {/* Conceptos */}
                    <div>
                      <h4 className="text-sm font-semibold text-blue-300 mb-3">💡 CONCEPTOS CLAVE</h4>
                      <ul className="space-y-1">
                        {proyecto.conceptos.map((concepto, idx) => (
                          <li key={idx} className="text-white flex items-start gap-2">
                            <span className="text-yellow-300 mt-1">•</span>
                            <span>{concepto}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Tiempo e Info */}
                    <div className="flex gap-6 p-4 bg-white/5 rounded-lg border border-white/10">
                      <div>
                        <p className="text-xs text-blue-300 font-semibold">TIEMPO ESTIMADO</p>
                        <p className="text-white font-bold">{proyecto.tiempoEstimado}</p>
                      </div>
                      {isCompleted && (
                        <div>
                          <p className="text-xs text-green-300 font-semibold">ESTADO</p>
                          <p className="text-green-400 font-bold">✅ COMPLETADO</p>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Stats */}
        <div className="mt-12 bg-white/10 backdrop-blur border border-white/20 rounded-xl p-6 text-center">
          <p className="text-blue-200">Has completado</p>
          <p className="text-4xl font-bold text-white">{projectsCompleted.length}/{PROYECTOS.length}</p>
          <p className="text-blue-200">proyectos educativos</p>
          {projectsCompleted.length === PROYECTOS.length && (
            <div className="mt-4 p-4 bg-green-500/20 border border-green-500/50 rounded-lg">
              <p className="text-green-300 font-bold text-lg">🎉 ¡FELICITACIONES!</p>
              <p className="text-green-100">¡Ya completaste todos los proyectos! Ahora estás listo para crear tu propio proyecto físico.</p>
            </div>
          )}
        </div>

        {/* Tips */}
        <div className="mt-8 bg-yellow-500/20 border border-yellow-500/50 rounded-lg p-6">
          <h3 className="text-yellow-300 font-bold mb-3">💭 Consejos para los Proyectos</h3>
          <ul className="space-y-2 text-yellow-100">
            <li>• <strong>Comienza siempre con el más simple:</strong> entender lo básico te ayudará con los complejos</li>
            <li>• <strong>Tómate tu tiempo:</strong> no hay prisa. Experimenta con cada paso</li>
            <li>• <strong>Prueba variaciones:</strong> ¿Qué pasa si cambias una resistencia? ¿Y si inviertes los cables?</li>
            <li>• <strong>Documenta tu trabajo:</strong> toma fotos o videos de tus circuitos funcionando</li>
            <li>• <strong>Pregunta si algo no funciona:</strong> la electrónica es de ensayo y error</li>
          </ul>
        </div>
      </div>

      {/* Modal de Diagrama */}
      {diagramaAbierto && (
        <DiagramaModal
          isOpen={!!diagramaAbierto}
          onClose={() => setDiagramaAbierto(null)}
          titulo={mapeoIlustraciones[diagramaAbierto.proyecto]?.[diagramaAbierto.paso]?.titulo}
          paso={`Paso ${diagramaAbierto.paso} del Proyecto ${diagramaAbierto.proyecto}`}
        >
          {mapeoIlustraciones[diagramaAbierto.proyecto]?.[diagramaAbierto.paso]?.componente && 
            mapeoIlustraciones[diagramaAbierto.proyecto][diagramaAbierto.paso].componente()}
        </DiagramaModal>
      )}
    </div>
  );
}
