import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import useStore from '../store/useStore';
import { BookOpen, Lightbulb, Award } from 'lucide-react';

export default function Home() {
  const navigate = useNavigate();
  const { userName, setUserName, theoryCompleted, projectsCompleted } = useStore();
  const [editingName, setEditingName] = useState(false);
  const [tempName, setTempName] = useState(userName);

  const handleNameChange = () => {
    if (tempName.trim()) {
      setUserName(tempName);
      setEditingName(false);
    }
  };

  const stats = [
    { label: 'Componentes Aprendidos', value: theoryCompleted.length, icon: BookOpen },
    { label: 'Proyectos Completados', value: projectsCompleted.length, icon: Award },
  ];

  const modules = [
    {
      id: 'teoria',
      title: 'Teoría de Componentes',
      description: 'Aprende cómo funcionan los componentes eléctricos básicos e intermedios',
      icon: BookOpen,
      color: 'from-blue-400 to-blue-600',
      path: '/teoria',
    },
    {
      id: 'proyectos',
      title: 'Proyectos y Ejercicios',
      description: 'Completa ejercicios prácticos para reforzar lo que aprendiste',
      icon: Lightbulb,
      color: 'from-purple-400 to-purple-600',
      path: '/proyectos',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 pt-8 pb-16">
      <div className="max-w-7xl mx-auto px-4">
        {/* Welcome Section */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-white mb-4">
            ¡Bienvenido/a, {userName}!
          </h1>
          <div className="flex justify-center gap-2">
            {editingName ? (
              <div className="flex gap-2">
                <input
                  type="text"
                  value={tempName}
                  onChange={(e) => setTempName(e.target.value)}
                  className="px-3 py-2 rounded text-gray-900"
                  autoFocus
                />
                <button
                  onClick={handleNameChange}
                  className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
                >
                  Guardar
                </button>
              </div>
            ) : (
              <button
                onClick={() => setEditingName(true)}
                className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
              >
                Cambiar Nombre
              </button>
            )}
          </div>
          <p className="text-blue-200 mt-4 text-lg">
            Aprende electrónica desde cero y crea tus propios proyectos
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div
                key={idx}
                className="bg-white/10 backdrop-blur border border-white/20 rounded-xl p-6 text-center"
              >
                <Icon className="w-8 h-8 text-blue-300 mx-auto mb-3" />
                <p className="text-gray-300 text-sm mb-2">{stat.label}</p>
                <p className="text-4xl font-bold text-white">{stat.value}</p>
              </div>
            );
          })}
        </div>

        {/* Modules */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {modules.map((module) => {
            const Icon = module.icon;
            return (
              <div
                key={module.id}
                onClick={() => navigate(module.path)}
                className={`group cursor-pointer bg-gradient-to-br ${module.color} rounded-xl p-8 shadow-xl transform transition hover:scale-105 hover:shadow-2xl`}
              >
                <div className="bg-white/20 w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:bg-white/30 transition">
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">{module.title}</h3>
                <p className="text-white/90 mb-6">{module.description}</p>
                <button className="bg-white text-gray-900 font-semibold px-6 py-2 rounded-lg hover:bg-gray-100 transition">
                  Ir →
                </button>
              </div>
            );
          })}
        </div>

        {/* Tips Section */}
        <div className="bg-white/10 backdrop-blur border border-white/20 rounded-xl p-8">
          <h2 className="text-2xl font-bold text-white mb-4">💡 Tips para empezar</h2>
          <ul className="space-y-3 text-blue-100">
            <li className="flex items-start gap-3">
              <span className="text-yellow-300 font-bold">1.</span>
              <span>Comienza en <strong>Teoría de Componentes</strong> para entender los básicos</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-yellow-300 font-bold">2.</span>
              <span>Lee bien cada componente y qué puede hacer</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-yellow-300 font-bold">3.</span>
              <span>Ve a <strong>Proyectos y Ejercicios</strong> para practicar</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-yellow-300 font-bold">4.</span>
              <span>Completa todos los ejercicios siguiendo los pasos</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
