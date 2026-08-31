import { create } from 'zustand';

const useStore = create((set) => ({
  // Usuario
  userName: localStorage.getItem('userName') || 'Estudiante',
  setUserName: (name) => {
    localStorage.setItem('userName', name);
    set({ userName: name });
  },

  // Progreso de Teoría
  theoryCompleted: JSON.parse(localStorage.getItem('theoryCompleted') || '[]'),
  completeTheory: (componentId) => {
    set((state) => {
      let updated;
      if (state.theoryCompleted.includes(componentId)) {
        // Si ya está completado, lo quitamos (desmarcar)
        updated = state.theoryCompleted.filter(id => id !== componentId);
      } else {
        // Si no está, lo agregamos (marcar)
        updated = [...state.theoryCompleted, componentId];
      }
      localStorage.setItem('theoryCompleted', JSON.stringify(updated));
      return { theoryCompleted: updated };
    });
  },

  // Progreso de Proyectos
  projectsCompleted: JSON.parse(localStorage.getItem('projectsCompleted') || '[]'),
  completeProject: (projectId) => {
    set((state) => {
      let updated;
      if (state.projectsCompleted.includes(projectId)) {
        // Si ya está completado, lo quitamos (desmarcar)
        updated = state.projectsCompleted.filter(id => id !== projectId);
      } else {
        // Si no está, lo agregamos (marcar)
        updated = [...state.projectsCompleted, projectId];
      }
      localStorage.setItem('projectsCompleted', JSON.stringify(updated));
      return { projectsCompleted: updated };
    });
  },

  // Circuitos guardados
  savedCircuits: JSON.parse(localStorage.getItem('savedCircuits') || '{}'),
  saveCircuit: (circuitId, circuitData) => {
    set((state) => {
      const updated = { ...state.savedCircuits, [circuitId]: circuitData };
      localStorage.setItem('savedCircuits', JSON.stringify(updated));
      return { savedCircuits: updated };
    });
  },
  loadCircuit: (circuitId) => {
    const state = useStore.getState();
    return state.savedCircuits[circuitId];
  },
}));

export default useStore;
