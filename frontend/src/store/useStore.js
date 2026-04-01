import { create } from 'zustand';
import { io } from 'socket.io-client';
import { generateAllFlights, getFlightDetail, generateEarthquakes } from '../utils/flightDataGenerator';
import { fetchFlights, fetchSatellites, fetchEarthquakes, fetchIntelMesh, fetchWeather, fetchSecurity, fetchFlightDetail as apiFetchFlightDetail } from '../services/flightService';

const BACKEND_URL = import.meta.env.VITE_API_URL || '';

const useStore = create((set, get) => ({
    // Core data
    planes: [],
    satellites: [],
    earthquakes: [],
    selectedAsset: null,
    selectedFlightDetail: null,
    events: [],
    
    // Map & layers
    activeLayers: { flights: true, earthquakes: true, satellites: true, clouds: false, weather: false, cams: false, grid: false },
    activeTab: 'WORLD',
    qualityMode: 'NORMAL',
    
    // Visual modes
    visualMode: 'NORMAL',
    nightVision: false,
    thermalView: false,
    enhancedContrast: false,
    
    // Sensors
    isoValue: 50,
    brightnessValue: 70,
    
    // Signal
    signalScanActive: false,
    signalStrength: 0,
    detectedSignals: [],
    
    // Security
    encryptionStatus: 'AES-256',
    intrusionAlerts: [],
    
    // Intel
    intelMeshStatus: null,
    weatherData: null,
    
    // Flight detail
    flightDetailLoading: false,
    flightAuthPassword: '',
    showPassengerData: false,
    
    // Map view
    mapCenter: { lat: 20, lng: 0 },
    mapZoom: 2,
    showRoute: null,

    // =================== ACTIONS ===================
    
    setActiveTab: (tab) => {
        const modeMap = { WORLD: 'NORMAL', CRT: 'CRT', NIGHT: 'NIGHT', SIGNAL: 'SIGNAL', TAC: 'TACTICAL', EYE: 'EO', SHIELD: 'SHIELD' };
        set({ activeTab: tab, visualMode: modeMap[tab] || 'NORMAL' });
    },
    
    toggleLayer: (layer) => set((state) => ({
        activeLayers: { ...state.activeLayers, [layer]: !state.activeLayers[layer] }
    })),
    
    setQualityMode: (mode) => set({ qualityMode: mode }),
    setSelectedAsset: (asset) => set({ selectedAsset: asset, selectedFlightDetail: null }),
    clearSelectedAsset: () => set({ selectedAsset: null, selectedFlightDetail: null, showRoute: null }),
    
    setIsoValue: (v) => set({ isoValue: v }),
    setBrightnessValue: (v) => set({ brightnessValue: v }),
    
    // Fetch flight detail — supports both local and API modes
    fetchFlightDetail: async (flightId) => {
        set({ flightDetailLoading: true });
        
        if (BACKEND_URL) {
            const data = await apiFetchFlightDetail(flightId);
            if (data) {
                set({ selectedFlightDetail: data, flightDetailLoading: false, showRoute: data.routePath || null });
                return;
            }
        }

        // Fallback to local generator
        setTimeout(() => {
            const data = getFlightDetail(flightId, 'WORLDVIEW2026');
            if (data) {
                set({ selectedFlightDetail: data, flightDetailLoading: false, showRoute: data.routePath || null });
            } else {
                set({ flightDetailLoading: false });
            }
        }, 300);
    },
    
    // Signal scanning
    startSignalScan: () => {
        set({ signalScanActive: true, signalStrength: 0, detectedSignals: [] });
        const scanInterval = setInterval(() => {
            const state = get();
            if (!state.signalScanActive) { clearInterval(scanInterval); return; }
            const newStrength = Math.min(100, state.signalStrength + Math.random() * 15);
            const types = ['ENCRYPTED_BURST', 'CELLULAR', 'SAT_DOWNLINK', 'RADIO', 'RADAR', 'WIFI'];
            const newSig = {
                id: Date.now().toString(36), type: types[Math.floor(Math.random() * types.length)],
                frequency: Math.floor(Math.random() * 5000 + 400),
                strength: Math.floor(Math.random() * 100)
            };
            set({ signalStrength: newStrength, detectedSignals: [newSig, ...state.detectedSignals].slice(0, 10) });
        }, 800);
    },
    stopSignalScan: () => set({ signalScanActive: false }),
    
    // Security
    toggleEncryption: () => set((state) => ({
        encryptionStatus: state.encryptionStatus === 'AES-256' ? 'QUANTUM-RSA' : state.encryptionStatus === 'QUANTUM-RSA' ? 'CHACHA20' : 'AES-256'
    })),
    
    // Night vision / thermal
    toggleNightVision: () => set((state) => ({ nightVision: !state.nightVision })),
    toggleThermalView: () => set((state) => ({ thermalView: !state.thermalView })),
    toggleEnhancedContrast: () => set((state) => ({ enhancedContrast: !state.enhancedContrast })),
    
    // ==========================================
    // INITIALIZATION ENGINE (LOCAL OR SERVER)
    // ==========================================
    initClientEngine: async () => {
        if (BACKEND_URL) {
            console.log('[SYSTEM] Initializing Live Uplink to:', BACKEND_URL);
            
            // Connect WebSocket
            const socket = io(BACKEND_URL);
            socket.on('flight_update', (update) => {
                // Update specific planes in the state
                set((state) => ({
                    planes: state.planes.map(p => {
                        const up = update.find(u => u.id === p.id);
                        return up ? { ...p, latitude: up.lat, longitude: up.lng, altitude: up.alt, true_track: up.hdg } : p;
                    })
                }));
            });

            socket.on('strategic_event', (event) => {
                set((state) => ({
                    events: [{ id: Date.now(), msg: `${event.data.message} (${event.data.severity})` }, ...state.events].slice(0, 50)
                }));
            });

            // Initial API load
            const [planes, satellites, quakes, intel, weather] = await Promise.all([
                fetchFlights(),
                fetchSatellites(),
                fetchEarthquakes(),
                fetchIntelMesh(),
                fetchWeather()
            ]);

            set({ 
                planes, 
                satellites, 
                earthquakes: quakes, 
                intelMeshStatus: intel, 
                weatherData: weather 
            });

            // Fallback interval for planes if socket is slow
            setInterval(async () => {
                const updatedPlanes = await fetchFlights();
                if (updatedPlanes.length > 0) set({ planes: updatedPlanes });
            }, 30000);

        } else {
            console.log('[SYSTEM] Initializing 100% Offline Simulation');
            // Initial load
            set({ 
                planes: generateAllFlights(),
                earthquakes: generateEarthquakes(),
                intelMeshStatus: { status: 'OPTIMAL', nodes: 124, latency: '4ms' },
                weatherData: { globalAlerts: 3, stormSystems: 1 },
                satellites: Array.from({ length: 15 }, () => ({
                    id: `SAT-${Math.floor(Math.random()*9000)+1000}`,
                    lat: (Math.random() - 0.5) * 160,
                    lng: (Math.random() - 0.5) * 360,
                    alt: Math.random() * 500 + 400
                })),
                intrusionAlerts: [] 
            });

            // Ticker loop for flights
            setInterval(() => {
                set({ planes: generateAllFlights() });
            }, 500);

            setInterval(() => {
                const events = ['Satellite pass overhead', 'High-altitude balloon detected', 'Comm burst intercepted', 'Unregistered drone activity'];
                set((state) => ({
                    events: [{ id: Date.now(), msg: events[Math.floor(Math.random() * events.length)] }, ...state.events].slice(0, 50)
                }));
            }, 15000);
        }
    }
}));

export default useStore;
