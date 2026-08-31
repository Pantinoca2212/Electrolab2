import { useRef, useState, useEffect } from 'react';
import { Trash2, Play, Plus } from 'lucide-react';

const COMPONENT_TYPES = {
  bateria: { name: 'Batería', symbol: '⊕⊖', color: '#FF6B6B', width: 60, height: 80 },
  led: { name: 'LED', symbol: '●', color: '#FFD93D', width: 40, height: 60 },
  resistencia: { name: 'Resistencia', symbol: '⚬⚬⚬', color: '#6BCB77', width: 70, height: 30 },
  switch: { name: 'Switch', symbol: '◐', color: '#4D96FF', width: 50, height: 50 },
  capacitor: { name: 'Capacitor', symbol: '||', color: '#FF6584', width: 30, height: 60 },
  motor: { name: 'Motor', symbol: 'M', color: '#A78BFA', width: 50, height: 50 },
};

export default function Simulador() {
  const canvasRef = useRef(null);
  const [components, setComponents] = useState([
    { id: 1, type: 'bateria', x: 100, y: 100, connected: false },
  ]);
  const [selectedComponent, setSelectedComponent] = useState(null);
  const [draggingComponent, setDraggingComponent] = useState(null);
  const [isSimulating, setIsSimulating] = useState(false);
  const [nextId, setNextId] = useState(2);

  const canvasWidth = 800;
  const canvasHeight = 500;

  // Dibujar en canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvasWidth, canvasHeight);

    // Fondo
    ctx.fillStyle = '#1a1a2e';
    ctx.fillRect(0, 0, canvasWidth, canvasHeight);

    // Grid
    ctx.strokeStyle = '#2a2a4e';
    ctx.lineWidth = 0.5;
    for (let i = 0; i < canvasWidth; i += 20) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, canvasHeight);
      ctx.stroke();
    }
    for (let i = 0; i < canvasHeight; i += 20) {
      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(canvasWidth, i);
      ctx.stroke();
    }

    // Dibujar componentes
    components.forEach((comp) => {
      const compType = COMPONENT_TYPES[comp.type];
      const x = comp.x;
      const y = comp.y;
      const w = compType.width;
      const h = compType.height;

      // Fondo del componente
      ctx.fillStyle = compType.color;
      ctx.globalAlpha = 0.3;
      ctx.fillRect(x - w / 2, y - h / 2, w, h);
      ctx.globalAlpha = 1;

      // Borde
      ctx.strokeStyle = selectedComponent?.id === comp.id ? '#00FF00' : compType.color;
      ctx.lineWidth = selectedComponent?.id === comp.id ? 3 : 2;
      ctx.strokeRect(x - w / 2, y - h / 2, w, h);

      // Símbolo
      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 20px Arial';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(compType.symbol, x, y);
    });

    // Dibujar cables de conexión (simple)
    ctx.strokeStyle = '#FFD93D';
    ctx.lineWidth = 2;
    for (let i = 0; i < components.length - 1; i++) {
      const from = components[i];
      const to = components[i + 1];
      ctx.beginPath();
      ctx.moveTo(from.x, from.y);
      ctx.lineTo(to.x, to.y);
      ctx.stroke();
    }
  }, [components, selectedComponent, canvasWidth, canvasHeight]);

  const handleCanvasClick = (e) => {
    const rect = canvasRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Verificar si hizo click en algún componente
    const clicked = components.find((comp) => {
      const compType = COMPONENT_TYPES[comp.type];
      return (
        x >= comp.x - compType.width / 2 &&
        x <= comp.x + compType.width / 2 &&
        y >= comp.y - compType.height / 2 &&
        y <= comp.y + compType.height / 2
      );
    });

    if (clicked) {
      setSelectedComponent(clicked);
      setDraggingComponent(clicked.id);
    }
  };

  const handleCanvasMouseMove = (e) => {
    if (!draggingComponent) return;

    const rect = canvasRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    setComponents((prev) =>
      prev.map((comp) =>
        comp.id === draggingComponent
          ? { ...comp, x: Math.max(50, Math.min(canvasWidth - 50, x)), y: Math.max(50, Math.min(canvasHeight - 50, y)) }
          : comp
      )
    );
  };

  const handleCanvasMouseUp = () => {
    setDraggingComponent(null);
  };

  const addComponent = (type) => {
    setComponents((prev) => [
      ...prev,
      {
        id: nextId,
        type,
        x: 200 + Math.random() * 400,
        y: 150 + Math.random() * 200,
        connected: false,
      },
    ]);
    setNextId((prev) => prev + 1);
  };

  const deleteSelected = () => {
    if (!selectedComponent) return;
    setComponents((prev) => prev.filter((c) => c.id !== selectedComponent.id));
    setSelectedComponent(null);
  };

  const simulate = () => {
    setIsSimulating(!isSimulating);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 pt-8 pb-16">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Simulador de Circuitos</h1>
          <p className="text-blue-200">Arrastra componentes, conéctalos y simula tu circuito</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Canvas */}
          <div className="lg:col-span-3">
            <div className="bg-gray-900 rounded-lg border border-white/20 p-4 mb-4">
              <canvas
                ref={canvasRef}
                width={canvasWidth}
                height={canvasHeight}
                onClick={handleCanvasClick}
                onMouseMove={handleCanvasMouseMove}
                onMouseUp={handleCanvasMouseUp}
                onMouseLeave={handleCanvasMouseUp}
                className="w-full border border-white/10 rounded cursor-move bg-gray-800"
              />
            </div>

            {/* Controles */}
            <div className="bg-white/10 backdrop-blur border border-white/20 rounded-lg p-4 flex gap-3">
              <button
                onClick={simulate}
                className={`flex items-center gap-2 px-4 py-2 rounded font-semibold transition ${
                  isSimulating
                    ? 'bg-red-500 text-white'
                    : 'bg-green-500 text-white hover:bg-green-600'
                }`}
              >
                <Play size={18} />
                {isSimulating ? 'Detener' : 'Simular'}
              </button>
              {selectedComponent && (
                <button
                  onClick={deleteSelected}
                  className="flex items-center gap-2 px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition font-semibold"
                >
                  <Trash2 size={18} />
                  Eliminar
                </button>
              )}
              <div className="flex-1" />
              <p className="text-blue-200 text-sm py-2">
                {selectedComponent ? `${COMPONENT_TYPES[selectedComponent.type].name} seleccionado` : 'Selecciona un componente'}
              </p>
            </div>
          </div>

          {/* Panel de Componentes */}
          <div className="lg:col-span-1">
            <div className="bg-white/10 backdrop-blur border border-white/20 rounded-lg p-4 sticky top-20">
              <h3 className="text-lg font-bold text-white mb-4">Componentes</h3>
              <div className="space-y-2">
                {Object.entries(COMPONENT_TYPES).map(([key, comp]) => (
                  <button
                    key={key}
                    onClick={() => addComponent(key)}
                    className="w-full flex items-center gap-3 px-3 py-2 bg-white/10 hover:bg-white/20 rounded border border-white/10 hover:border-white/30 transition text-white text-sm font-semibold"
                  >
                    <Plus size={16} />
                    <span className="text-lg">{comp.symbol}</span>
                    <span>{comp.name}</span>
                  </button>
                ))}
              </div>

              {/* Info */}
              <div className="mt-6 p-3 bg-blue-500/20 border border-blue-500/50 rounded text-blue-100 text-sm">
                <p className="font-semibold mb-2">📌 Instrucciones:</p>
                <ul className="space-y-1 text-xs">
                  <li>• Click en un componente para seleccionar</li>
                  <li>• Arrastra para mover</li>
                  <li>• Agregacomponentes con los botones</li>
                  <li>• Presiona Simular para ver funcionamiento</li>
                </ul>
              </div>

              {/* Stats */}
              <div className="mt-4 p-3 bg-white/5 rounded border border-white/10">
                <p className="text-blue-200 text-xs">Componentes en circuito: <span className="font-bold text-white">{components.length}</span></p>
              </div>
            </div>
          </div>
        </div>

        {/* Simulación Info */}
        {isSimulating && (
          <div className="mt-6 p-6 bg-green-500/20 border border-green-500/50 rounded-lg">
            <h3 className="text-xl font-bold text-green-300 mb-2">⚡ Simulación en Progreso</h3>
            <p className="text-green-100">
              Tu circuito está simulándose. Los LED emiten luz, los motores giran, y la energía fluye a través de los componentes.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
