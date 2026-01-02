import { create } from 'zustand';
import axios from 'axios';

const BACKEND_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5000';
const useAsteroidStore = create((set) => ({
    type: 'C',
    speed: '10',
    distance: '',
    size: '1',
    damage: '',
    launched: false,
    xdistance: 100,
    ydistance: 50,
    zdistance: 0,
    launched2:true,
    clicked:true,
    crashed:false,
    orbitpage:true,

    setType: (type) => set({ type }),
    setSpeed: (speed) => set({ speed }),
    setDistance: (distance) => set({ distance }),
    setSize: (size) => set({ size }),
    setDamage: (damage) => set({ damage }),
    setLaunched: (launched) => set({ launched }),
    setX: (xdistance) => set({ xdistance }),
    setY: (ydistance) => set({ ydistance }),
    setZ: (zdistance) => set({ zdistance }),
    setLaunched2: (launched2)=>set({launched2}),
    setClicked:(clicked)=>set({clicked}),
    setCrashed:(crashed)=>set({crashed}),
    setOrbitpage:(orbitpage)=>set({orbitpage}),

    runSimulation: () =>
        set((state) => {
            const typeMultiplier = state.type === 'A' ? 1.2 : state.type === 'B' ? 1.5 : 1;
            const damage =
                ((Number(state.speed) || 0) * (Number(state.size) || 0)) /
                ((Number(state.distance) || 1)) *
                typeMultiplier;
            return { damage };
        }),

    fetchAsteroids: async () => {
    set({ loadingAsteroids: true });
    try {
      const res = await axios.get(`${BACKEND_BASE}/api/asteroids`);
      set({ asteroids: res.data || [], loadingAsteroids: false });
      console.log(`fetchAsteroids: loaded ${res.data?.length ?? 0}`);
    } catch (err) {
      console.error('fetchAsteroids error', err);
      set({ loadingAsteroids: false });
    }
  },

  // --- fetch details for a selected asteroid ---
  fetchAsteroidDetails: async (name) => {
    if (!name) return;
    try {
      const res = await axios.get(`${BACKEND_BASE}/api/asteroids/${encodeURIComponent(name)}`);
      const data = res.data;

      // Use size directly from API (diameter/2)
      const size = Number(data.size) || 1;

      set({
        selectedAsteroid: data,
        speed: Number(data.speed) || 0,
        size,
        xdistance: 100, // constant
        ydistance: 50,  // constant
        zdistance: 0,   // constant
        distance: Number(data.missDistance) || 0,
      });

      console.log('fetchAsteroidDetails -> set state for', name, { speed: data.speed, size, position: { x:100, y:50, z:0 } });
    } catch (err) {
      console.error('fetchAsteroidDetails error', err);
    }
  },
}));

export default useAsteroidStore;