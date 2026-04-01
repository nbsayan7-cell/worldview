const BASE = import.meta.env.VITE_API_URL ? `${import.meta.env.VITE_API_URL}/api` : '/api';

export const fetchFlights = async () => {
    try {
        const response = await fetch(`${BASE}/flights`);
        const data = await response.json();
        return Array.isArray(data) ? data.filter(f => f.latitude && f.longitude) : [];
    } catch (error) {
        console.error('[UPLINK] Flight data fetch failed:', error);
        return [];
    }
};

export const fetchSatellites = async () => {
    try {
        const response = await fetch(`${BASE}/satellites`);
        const data = await response.json();
        return Array.isArray(data) ? data : [];
    } catch (error) {
        console.error('[UPLINK] Satellite data fetch failed:', error);
        return [];
    }
};

export const fetchEarthquakes = async () => {
    try {
        const response = await fetch(`${BASE}/earthquakes`);
        const data = await response.json();
        return Array.isArray(data) ? data : [];
    } catch (error) {
        console.error('[UPLINK] Earthquake data fetch failed:', error);
        return [];
    }
};

export const fetchIntelMesh = async () => {
    try {
        const response = await fetch(`${BASE}/intel-mesh`);
        return await response.json();
    } catch (error) {
        console.error('[UPLINK] Intel mesh fetch failed:', error);
        return null;
    }
};

export const fetchWeather = async () => {
    try {
        const response = await fetch(`${BASE}/weather`);
        return await response.json();
    } catch (error) {
        console.error('[UPLINK] Weather fetch failed:', error);
        return null;
    }
};

export const fetchSecurity = async () => {
    try {
        const response = await fetch(`${BASE}/security`);
        return await response.json();
    } catch (error) {
        console.error('[UPLINK] Security fetch failed:', error);
        return null;
    }
};

export const fetchFlightDetail = async (icao24) => {
    try {
        const response = await fetch(`${BASE}/flights/${icao24}`);
        return await response.json();
    } catch (error) {
        console.error('[UPLINK] Flight detail fetch failed:', error);
        return null;
    }
};

export const fetchCCTV = async () => {
    try {
        const response = await fetch(`${BASE}/cctv`);
        return await response.json();
    } catch (error) {
        console.error('[UPLINK] CCTV fetch failed:', error);
        return [];
    }
};
