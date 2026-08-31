import { useState } from 'react';
import { Link } from 'react-router-dom';
import useStore from '../store/useStore';
import { Zap, Menu, X } from 'lucide-react';

export default function Navbar() {
  const { userName, theoryCompleted, projectsCompleted } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  const totalProgress = theoryCompleted.length + projectsCompleted.length;

  return (
    <nav className="sticky top-0 z-50 bg-gradient-to-r from-blue-600 to-purple-600 shadow-lg">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <Zap className="w-8 h-8 text-yellow-300" />
            <span className="text-2xl font-bold text-white">ELECTRO LAB</span>
          </Link>

          {/* Menu Desktop */}
          <div className="hidden md:flex items-center gap-8">
            <Link to="/" className="text-white hover:text-yellow-300 transition">Inicio</Link>
            <Link to="/teoria" className="text-white hover:text-yellow-300 transition">Teoría</Link>
            <Link to="/proyectos" className="text-white hover:text-yellow-300 transition">Proyectos</Link>
          </div>

          {/* Usuario y Progreso */}
          <div className="hidden md:flex items-center gap-4">
            <div className="text-white text-right">
              <p className="text-sm font-semibold">{userName}</p>
              <p className="text-xs opacity-80">Progreso: {totalProgress} completados</p>
            </div>
            <div className="w-8 h-8 rounded-full bg-yellow-300 flex items-center justify-center font-bold">
              {userName.charAt(0)}
            </div>
          </div>

          {/* Menu Mobile */}
          <button 
            className="md:hidden text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <Link to="/" className="block text-white hover:bg-blue-700 p-2 rounded">Inicio</Link>
            <Link to="/teoria" className="block text-white hover:bg-blue-700 p-2 rounded">Teoría</Link>
            <Link to="/proyectos" className="block text-white hover:bg-blue-700 p-2 rounded">Proyectos</Link>
          </div>
        )}
      </div>
    </nav>
  );
}
