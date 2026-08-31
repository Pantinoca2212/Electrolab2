// PROYECTO 1: Linterna Simple con LED (6 pasos) ✅
export const Paso1Ilustracion = () => (
  <svg viewBox="0 0 400 300" className="w-full max-w-md h-auto">
    <rect width="400" height="300" fill="#f0f9ff"/>
    <text x="200" y="30" textAnchor="middle" className="text-lg font-bold" fill="#333">PASO 1: Batería</text>
    <rect x="140" y="80" width="120" height="160" rx="8" fill="#FF6B6B" stroke="#8B0000" strokeWidth="3"/>
    <rect x="165" y="60" width="20" height="25" fill="#8B0000"/>
    <text x="200" y="155" textAnchor="middle" fontSize="52" fontWeight="bold" fill="white">+</text>
    <text x="200" y="230" textAnchor="middle" fontSize="40" fontWeight="bold" fill="#8B0000">−</text>
    <text x="200" y="275" textAnchor="middle" fontSize="13" fill="#333" fontWeight="bold">3V</text>
  </svg>
);

export const Paso2Ilustracion = () => (
  <svg viewBox="0 0 400 300" className="w-full max-w-md h-auto">
    <rect width="400" height="300" fill="#f0f9ff"/>
    <text x="200" y="30" textAnchor="middle" className="text-lg font-bold" fill="#333">PASO 2: Cable Rojo (+)</text>
    <rect x="50" y="80" width="100" height="140" rx="8" fill="#FF6B6B" stroke="#8B0000" strokeWidth="2"/>
    <text x="100" y="155" textAnchor="middle" fontSize="42" fontWeight="bold" fill="white">+</text>
    <line x1="150" y1="110" x2="250" y2="110" stroke="#FF0000" strokeWidth="6" strokeLinecap="round"/>
    <circle cx="260" cy="110" r="8" fill="#FF0000"/>
    <text x="200" y="250" textAnchor="middle" fontSize="12" fill="#666">Cable rojo desde (+)</text>
  </svg>
);

export const Paso3Ilustracion = () => (
  <svg viewBox="0 0 400 300" className="w-full max-w-md h-auto">
    <rect width="400" height="300" fill="#f0f9ff"/>
    <text x="200" y="30" textAnchor="middle" className="text-lg font-bold" fill="#333">PASO 3: Resistencia 220Ω</text>
    <rect x="50" y="80" width="100" height="140" rx="8" fill="#FF6B6B" stroke="#8B0000" strokeWidth="2"/>
    <text x="100" y="155" textAnchor="middle" fontSize="42" fontWeight="bold" fill="white">+</text>
    <line x1="150" y1="110" x2="170" y2="110" stroke="#FF0000" strokeWidth="6"/>
    <rect x="170" y="95" width="60" height="30" rx="3" fill="white" stroke="#6BCB77" strokeWidth="3"/>
    <text x="200" y="117" textAnchor="middle" fontSize="13" fontWeight="bold" fill="#6BCB77">220Ω</text>
    <line x1="230" y1="110" x2="250" y2="110" stroke="#FF0000" strokeWidth="6"/>
    <text x="200" y="250" textAnchor="middle" fontSize="12" fill="#666">Protege el LED</text>
  </svg>
);

export const Paso4Ilustracion = () => (
  <svg viewBox="0 0 400 300" className="w-full max-w-md h-auto">
    <rect width="400" height="300" fill="#f0f9ff"/>
    <text x="200" y="30" textAnchor="middle" className="text-lg font-bold" fill="#333">PASO 4: LED</text>
    <rect x="50" y="80" width="100" height="140" rx="8" fill="#FF6B6B" stroke="#8B0000" strokeWidth="2"/>
    <text x="100" y="155" textAnchor="middle" fontSize="42" fontWeight="bold" fill="white">+</text>
    <line x1="150" y1="110" x2="170" y2="110" stroke="#FF0000" strokeWidth="6"/>
    <rect x="170" y="95" width="60" height="30" rx="3" fill="white" stroke="#6BCB77" strokeWidth="2"/>
    <text x="200" y="117" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#6BCB77">220Ω</text>
    <line x1="230" y1="110" x2="260" y2="110" stroke="#FF0000" strokeWidth="6"/>
    <circle cx="280" cy="110" r="15" fill="#FFD93D" stroke="#FFA500" strokeWidth="3"/>
    <text x="280" y="116" textAnchor="middle" fontSize="20" fontWeight="bold" fill="#FF6B00">●</text>
    <line x1="280" y1="125" x2="280" y2="165" stroke="#333" strokeWidth="3"/>
    <text x="280" y="185" textAnchor="middle" fontSize="10" fill="#666">LED</text>
  </svg>
);

export const Paso5Ilustracion = () => (
  <svg viewBox="0 0 400 300" className="w-full max-w-md h-auto">
    <rect width="400" height="300" fill="#f0f9ff"/>
    <text x="200" y="30" textAnchor="middle" className="text-lg font-bold" fill="#333">PASO 5: Cerrar Circuito</text>
    <rect x="50" y="80" width="100" height="140" rx="8" fill="#FF6B6B" stroke="#8B0000" strokeWidth="2"/>
    <text x="100" y="145" textAnchor="middle" fontSize="36" fontWeight="bold" fill="white">+</text>
    <text x="100" y="200" textAnchor="middle" fontSize="28" fontWeight="bold" fill="#8B0000">−</text>
    <line x1="150" y1="110" x2="170" y2="110" stroke="#FF0000" strokeWidth="5"/>
    <rect x="170" y="95" width="55" height="30" rx="3" fill="white" stroke="#6BCB77" strokeWidth="2"/>
    <text x="197" y="117" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#6BCB77">220Ω</text>
    <line x1="225" y1="110" x2="260" y2="110" stroke="#FF0000" strokeWidth="5"/>
    <circle cx="280" cy="110" r="14" fill="#FFD93D" stroke="#FFA500" strokeWidth="2"/>
    <text x="280" y="115" textAnchor="middle" fontSize="18" fontWeight="bold" fill="#FF6B00">●</text>
    <line x1="280" y1="124" x2="280" y2="180" stroke="#333" strokeWidth="3"/>
    <line x1="280" y1="180" x2="150" y2="180" stroke="#000000" strokeWidth="5"/>
    <text x="200" y="250" textAnchor="middle" fontSize="12" fill="#666">Cable negro cierra circuito</text>
  </svg>
);

export const Paso6Ilustracion = () => (
  <svg viewBox="0 0 400 300" className="w-full max-w-md h-auto">
    <rect width="400" height="300" fill="#1a1a2e"/>
    <text x="200" y="30" textAnchor="middle" className="text-lg font-bold" fill="#fff">PASO 6: ¡LED Brilla!</text>
    <rect x="50" y="80" width="100" height="140" rx="8" fill="#FF6B6B" stroke="#8B0000" strokeWidth="2"/>
    <text x="100" y="145" textAnchor="middle" fontSize="36" fontWeight="bold" fill="white">+</text>
    <text x="100" y="200" textAnchor="middle" fontSize="28" fontWeight="bold" fill="#8B0000">−</text>
    <line x1="150" y1="110" x2="170" y2="110" stroke="#FF0000" strokeWidth="5"/>
    <rect x="170" y="95" width="55" height="30" rx="3" fill="white" stroke="#6BCB77" strokeWidth="2"/>
    <line x1="225" y1="110" x2="260" y2="110" stroke="#FF0000" strokeWidth="5"/>
    <circle cx="280" cy="110" r="25" fill="#FFFF00" opacity="0.8"/>
    <circle cx="280" cy="110" r="18" fill="#FFFF66"/>
    <circle cx="280" cy="110" r="30" fill="none" stroke="#FFD93D" opacity="0.3" strokeWidth="2"/>
    <line x1="280" y1="135" x2="280" y2="180" stroke="#333" strokeWidth="3"/>
    <line x1="280" y1="180" x2="150" y2="180" stroke="#000000" strokeWidth="5"/>
    <text x="200" y="250" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#FFD93D">✓ ¡ÉXITO!</text>
  </svg>
);

// PROYECTO 2, 3, 4, 5
export const P2Paso1 = () => (<svg viewBox="0 0 400 300" className="w-full max-w-md h-auto"><rect width="400" height="300" fill="#f0f9ff"/><text x="200" y="150" textAnchor="middle" fontSize="16" fontWeight="bold" fill="#333">P2: Paso 1</text></svg>);
export const P2Paso2 = () => (<svg viewBox="0 0 400 300" className="w-full max-w-md h-auto"><rect width="400" height="300" fill="#f0f9ff"/><text x="200" y="150" textAnchor="middle" fontSize="16" fontWeight="bold" fill="#333">P2: Paso 2</text></svg>);
export const P2Paso3 = () => (<svg viewBox="0 0 400 300" className="w-full max-w-md h-auto"><rect width="400" height="300" fill="#f0f9ff"/><text x="200" y="150" textAnchor="middle" fontSize="16" fontWeight="bold" fill="#333">P2: Paso 3</text></svg>);
export const P2Paso4 = () => (<svg viewBox="0 0 400 300" className="w-full max-w-md h-auto"><rect width="400" height="300" fill="#f0f9ff"/><text x="200" y="150" textAnchor="middle" fontSize="16" fontWeight="bold" fill="#333">P2: Paso 4</text></svg>);
export const P2Paso5 = () => (<svg viewBox="0 0 400 300" className="w-full max-w-md h-auto"><rect width="400" height="300" fill="#f0f9ff"/><text x="200" y="150" textAnchor="middle" fontSize="16" fontWeight="bold" fill="#333">P2: Paso 5</text></svg>);
export const P2Paso6 = () => (<svg viewBox="0 0 400 300" className="w-full max-w-md h-auto"><rect width="400" height="300" fill="#f0f9ff"/><text x="200" y="150" textAnchor="middle" fontSize="16" fontWeight="bold" fill="#333">P2: Paso 6</text></svg>);

export const P3Paso1 = () => (<svg viewBox="0 0 400 300" className="w-full max-w-md h-auto"><rect width="400" height="300" fill="#f0f9ff"/><text x="200" y="150" textAnchor="middle" fontSize="16" fontWeight="bold" fill="#333">P3: Paso 1</text></svg>);
export const P3Paso2 = () => (<svg viewBox="0 0 400 300" className="w-full max-w-md h-auto"><rect width="400" height="300" fill="#f0f9ff"/><text x="200" y="150" textAnchor="middle" fontSize="16" fontWeight="bold" fill="#333">P3: Paso 2</text></svg>);
export const P3Paso3 = () => (<svg viewBox="0 0 400 300" className="w-full max-w-md h-auto"><rect width="400" height="300" fill="#f0f9ff"/><text x="200" y="150" textAnchor="middle" fontSize="16" fontWeight="bold" fill="#333">P3: Paso 3</text></svg>);
export const P3Paso4 = () => (<svg viewBox="0 0 400 300" className="w-full max-w-md h-auto"><rect width="400" height="300" fill="#f0f9ff"/><text x="200" y="150" textAnchor="middle" fontSize="16" fontWeight="bold" fill="#333">P3: Paso 4</text></svg>);
export const P3Paso5 = () => (<svg viewBox="0 0 400 300" className="w-full max-w-md h-auto"><rect width="400" height="300" fill="#f0f9ff"/><text x="200" y="150" textAnchor="middle" fontSize="16" fontWeight="bold" fill="#333">P3: Paso 5</text></svg>);
export const P3Paso6 = () => (<svg viewBox="0 0 400 300" className="w-full max-w-md h-auto"><rect width="400" height="300" fill="#f0f9ff"/><text x="200" y="150" textAnchor="middle" fontSize="16" fontWeight="bold" fill="#333">P3: Paso 6</text></svg>);

export const P4Paso1 = () => (<svg viewBox="0 0 400 300" className="w-full max-w-md h-auto"><rect width="400" height="300" fill="#f0f9ff"/><text x="200" y="150" textAnchor="middle" fontSize="16" fontWeight="bold" fill="#333">P4: Paso 1</text></svg>);
export const P4Paso2 = () => (<svg viewBox="0 0 400 300" className="w-full max-w-md h-auto"><rect width="400" height="300" fill="#f0f9ff"/><text x="200" y="150" textAnchor="middle" fontSize="16" fontWeight="bold" fill="#333">P4: Paso 2</text></svg>);
export const P4Paso3 = () => (<svg viewBox="0 0 400 300" className="w-full max-w-md h-auto"><rect width="400" height="300" fill="#f0f9ff"/><text x="200" y="150" textAnchor="middle" fontSize="16" fontWeight="bold" fill="#333">P4: Paso 3</text></svg>);
export const P4Paso4 = () => (<svg viewBox="0 0 400 300" className="w-full max-w-md h-auto"><rect width="400" height="300" fill="#f0f9ff"/><text x="200" y="150" textAnchor="middle" fontSize="16" fontWeight="bold" fill="#333">P4: Paso 4</text></svg>);
export const P4Paso5 = () => (<svg viewBox="0 0 400 300" className="w-full max-w-md h-auto"><rect width="400" height="300" fill="#f0f9ff"/><text x="200" y="150" textAnchor="middle" fontSize="16" fontWeight="bold" fill="#333">P4: Paso 5</text></svg>);
export const P4Paso6 = () => (<svg viewBox="0 0 400 300" className="w-full max-w-md h-auto"><rect width="400" height="300" fill="#f0f9ff"/><text x="200" y="150" textAnchor="middle" fontSize="16" fontWeight="bold" fill="#333">P4: Paso 6</text></svg>);
export const P4Paso7 = () => (<svg viewBox="0 0 400 300" className="w-full max-w-md h-auto"><rect width="400" height="300" fill="#E0F2FE"/><text x="200" y="150" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#0C4A6E">Invertir cables = gira al revés</text></svg>);

export const P5Paso1 = () => (<svg viewBox="0 0 400 300" className="w-full max-w-md h-auto"><rect width="400" height="300" fill="#f0f9ff"/><text x="200" y="150" textAnchor="middle" fontSize="16" fontWeight="bold" fill="#333">P5: Paso 1</text></svg>);
export const P5Paso2 = () => (<svg viewBox="0 0 400 300" className="w-full max-w-md h-auto"><rect width="400" height="300" fill="#f0f9ff"/><text x="200" y="150" textAnchor="middle" fontSize="16" fontWeight="bold" fill="#333">P5: Paso 2</text></svg>);
export const P5Paso3 = () => (<svg viewBox="0 0 400 300" className="w-full max-w-md h-auto"><rect width="400" height="300" fill="#f0f9ff"/><text x="200" y="150" textAnchor="middle" fontSize="16" fontWeight="bold" fill="#333">P5: Paso 3</text></svg>);
export const P5Paso4 = () => (<svg viewBox="0 0 400 300" className="w-full max-w-md h-auto"><rect width="400" height="300" fill="#f0f9ff"/><text x="200" y="150" textAnchor="middle" fontSize="16" fontWeight="bold" fill="#333">P5: Paso 4</text></svg>);
export const P5Paso5 = () => (<svg viewBox="0 0 400 300" className="w-full max-w-md h-auto"><rect width="400" height="300" fill="#f0f9ff"/><text x="200" y="150" textAnchor="middle" fontSize="16" fontWeight="bold" fill="#333">P5: Paso 5</text></svg>);
export const P5Paso6 = () => (<svg viewBox="0 0 400 300" className="w-full max-w-md h-auto"><rect width="400" height="300" fill="#f0f9ff"/><text x="200" y="150" textAnchor="middle" fontSize="16" fontWeight="bold" fill="#333">P5: Paso 6</text></svg>);
export const P5Paso7 = () => (<svg viewBox="0 0 400 300" className="w-full max-w-md h-auto"><rect width="400" height="300" fill="#1a1a2e"/><text x="200" y="150" textAnchor="middle" fontSize="16" fontWeight="bold" fill="#fff">P5: Paso 7</text></svg>);

// Proyectos 6-9
export const P6Paso1 = () => (<svg viewBox="0 0 400 300" className="w-full max-w-md h-auto"><rect width="400" height="300" fill="#f0f9ff"/><text x="200" y="150" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#333">P6: LDR Sensor</text></svg>);
export const P6Paso2 = () => (<svg viewBox="0 0 400 300" className="w-full max-w-md h-auto"><rect width="400" height="300" fill="#f0f9ff"/><text x="200" y="150" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#333">P6: Paso 2</text></svg>);
export const P6Paso3 = () => (<svg viewBox="0 0 400 300" className="w-full max-w-md h-auto"><rect width="400" height="300" fill="#f0f9ff"/><text x="200" y="150" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#333">P6: Paso 3</text></svg>);
export const P6Paso4 = () => (<svg viewBox="0 0 400 300" className="w-full max-w-md h-auto"><rect width="400" height="300" fill="#f0f9ff"/><text x="200" y="150" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#333">P6: Paso 4</text></svg>);
export const P6Paso5 = () => (<svg viewBox="0 0 400 300" className="w-full max-w-md h-auto"><rect width="400" height="300" fill="#f0f9ff"/><text x="200" y="150" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#333">P6: Paso 5</text></svg>);
export const P6Paso6 = () => (<svg viewBox="0 0 400 300" className="w-full max-w-md h-auto"><rect width="400" height="300" fill="#FEF3C7"/><text x="200" y="150" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#333">Con luz</text></svg>);
export const P6Paso7 = () => (<svg viewBox="0 0 400 300" className="w-full max-w-md h-auto"><rect width="400" height="300" fill="#1a1a2e"/><text x="200" y="150" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#fff">Sin luz</text></svg>);
export const P6Paso8 = () => (<svg viewBox="0 0 400 300" className="w-full max-w-md h-auto"><rect width="400" height="300" fill="#E0F2FE"/><text x="200" y="150" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#0C4A6E">Experimenta con tu mano</text></svg>);

export const P7Paso1 = () => (<svg viewBox="0 0 400 300" className="w-full max-w-md h-auto"><rect width="400" height="300" fill="#f0f9ff"/><text x="200" y="150" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#333">P7: Alarma Doble</text></svg>);
export const P7Paso2 = () => (<svg viewBox="0 0 400 300" className="w-full max-w-md h-auto"><rect width="400" height="300" fill="#f0f9ff"/><text x="200" y="150" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#333">P7: Paso 2</text></svg>);
export const P7Paso3 = () => (<svg viewBox="0 0 400 300" className="w-full max-w-md h-auto"><rect width="400" height="300" fill="#f0f9ff"/><text x="200" y="150" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#333">P7: Paso 3</text></svg>);
export const P7Paso4 = () => (<svg viewBox="0 0 400 300" className="w-full max-w-md h-auto"><rect width="400" height="300" fill="#f0f9ff"/><text x="200" y="150" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#333">P7: Paso 4</text></svg>);
export const P7Paso5 = () => (<svg viewBox="0 0 400 300" className="w-full max-w-md h-auto"><rect width="400" height="300" fill="#f0f9ff"/><text x="200" y="150" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#333">P7: Paso 5</text></svg>);
export const P7Paso6 = () => (<svg viewBox="0 0 400 300" className="w-full max-w-md h-auto"><rect width="400" height="300" fill="#f0f9ff"/><text x="200" y="150" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#333">P7: Paso 6</text></svg>);
export const P7Paso7 = () => (<svg viewBox="0 0 400 300" className="w-full max-w-md h-auto"><rect width="400" height="300" fill="#1a1a2e"/><text x="200" y="150" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#fff">¡Ambos!</text></svg>);
export const P7Paso8 = () => (<svg viewBox="0 0 400 300" className="w-full max-w-md h-auto"><rect width="400" height="300" fill="#E0F2FE"/><text x="200" y="150" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#0C4A6E">Conexión paralela</text></svg>);

export const P8Paso1 = () => (<svg viewBox="0 0 400 300" className="w-full max-w-md h-auto"><rect width="400" height="300" fill="#f0f9ff"/><text x="200" y="150" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#333">P8: Control Velocidad</text></svg>);
export const P8Paso2 = () => (<svg viewBox="0 0 400 300" className="w-full max-w-md h-auto"><rect width="400" height="300" fill="#f0f9ff"/><text x="200" y="150" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#333">P8: Paso 2</text></svg>);
export const P8Paso3 = () => (<svg viewBox="0 0 400 300" className="w-full max-w-md h-auto"><rect width="400" height="300" fill="#f0f9ff"/><text x="200" y="150" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#333">P8: Paso 3</text></svg>);
export const P8Paso4 = () => (<svg viewBox="0 0 400 300" className="w-full max-w-md h-auto"><rect width="400" height="300" fill="#f0f9ff"/><text x="200" y="150" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#333">P8: Paso 4</text></svg>);
export const P8Paso5 = () => (<svg viewBox="0 0 400 300" className="w-full max-w-md h-auto"><rect width="400" height="300" fill="#FEF3C7"/><text x="200" y="150" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#333">Lento</text></svg>);
export const P8Paso6 = () => (<svg viewBox="0 0 400 300" className="w-full max-w-md h-auto"><rect width="400" height="300" fill="#DBEAFE"/><text x="200" y="150" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#0C4A6E">Medio</text></svg>);
export const P8Paso7 = () => (<svg viewBox="0 0 400 300" className="w-full max-w-md h-auto"><rect width="400" height="300" fill="#D1FAE5"/><text x="200" y="150" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#065F46">Rápido</text></svg>);
export const P8Paso8 = () => (<svg viewBox="0 0 400 300" className="w-full max-w-md h-auto"><rect width="400" height="300" fill="#E0F2FE"/><text x="200" y="150" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#0C4A6E">🎚 Control total</text></svg>);

export const P9Paso1 = () => (<svg viewBox="0 0 400 300" className="w-full max-w-md h-auto"><rect width="400" height="300" fill="#f0f9ff"/><text x="200" y="150" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#333">P9: Linterna Inteligente</text></svg>);
export const P9Paso2 = () => (<svg viewBox="0 0 400 300" className="w-full max-w-md h-auto"><rect width="400" height="300" fill="#f0f9ff"/><text x="200" y="150" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#333">P9: Paso 2</text></svg>);
export const P9Paso3 = () => (<svg viewBox="0 0 400 300" className="w-full max-w-md h-auto"><rect width="400" height="300" fill="#f0f9ff"/><text x="200" y="150" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#333">P9: Paso 3</text></svg>);
export const P9Paso4 = () => (<svg viewBox="0 0 400 300" className="w-full max-w-md h-auto"><rect width="400" height="300" fill="#f0f9ff"/><text x="200" y="150" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#333">P9: Paso 4</text></svg>);
export const P9Paso5 = () => (<svg viewBox="0 0 400 300" className="w-full max-w-md h-auto"><rect width="400" height="300" fill="#f0f9ff"/><text x="200" y="150" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#333">P9: Paso 5</text></svg>);
export const P9Paso6 = () => (<svg viewBox="0 0 400 300" className="w-full max-w-md h-auto"><rect width="400" height="300" fill="#f0f9ff"/><text x="200" y="150" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#333">P9: Paso 6</text></svg>);
export const P9Paso7 = () => (<svg viewBox="0 0 400 300" className="w-full max-w-md h-auto"><rect width="400" height="300" fill="#FEF3C7"/><text x="200" y="150" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#333">🌙 Oscuridad</text></svg>);
export const P9Paso8 = () => (<svg viewBox="0 0 400 300" className="w-full max-w-md h-auto"><rect width="400" height="300" fill="#DBEAFE"/><text x="200" y="150" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#0C4A6E">☀️ Luz</text></svg>);
