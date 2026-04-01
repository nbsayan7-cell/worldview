// ==================================================================
// WORLDVIEW SERVER — 100% CODE-GENERATED DATA, ZERO EXTERNAL APIs
// ==================================================================
import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import cors from 'cors';

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, { cors: { origin: '*' } });
app.use(cors());
app.use(express.json());

// =================== INLINE DATA GENERATORS ===================
function rand(min, max) { return Math.random() * (max - min) + min; }
function randInt(min, max) { return Math.floor(rand(min, max + 1)); }
function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
function genHex() { return Math.random().toString(16).slice(2, 8); }

function greatCircleDist(lat1, lon1, lat2, lon2) {
    const R = 6371, d2r = Math.PI / 180;
    const dLat = (lat2 - lat1) * d2r, dLon = (lon2 - lon1) * d2r;
    const a = Math.sin(dLat / 2) ** 2 + Math.cos(lat1 * d2r) * Math.cos(lat2 * d2r) * Math.sin(dLon / 2) ** 2;
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}
function interpolate(lat1, lon1, lat2, lon2, f) {
    const d2r = Math.PI / 180, r2d = 180 / Math.PI;
    const p1 = lat1 * d2r, l1 = lon1 * d2r, p2 = lat2 * d2r, l2 = lon2 * d2r;
    const d = 2 * Math.asin(Math.sqrt(Math.sin((p2 - p1) / 2) ** 2 + Math.cos(p1) * Math.cos(p2) * Math.sin((l2 - l1) / 2) ** 2));
    if (d < 0.0001) return { lat: lat1, lng: lon1 };
    const A = Math.sin((1 - f) * d) / Math.sin(d), B = Math.sin(f * d) / Math.sin(d);
    const x = A * Math.cos(p1) * Math.cos(l1) + B * Math.cos(p2) * Math.cos(l2);
    const y = A * Math.cos(p1) * Math.sin(l1) + B * Math.cos(p2) * Math.sin(l2);
    const z = A * Math.sin(p1) + B * Math.sin(p2);
    return { lat: Math.atan2(z, Math.sqrt(x ** 2 + y ** 2)) * r2d, lng: Math.atan2(y, x) * r2d };
}
function bearing(lat1, lon1, lat2, lon2) {
    const d2r = Math.PI / 180, dLon = (lon2 - lon1) * d2r;
    const y = Math.sin(dLon) * Math.cos(lat2 * d2r);
    const x = Math.cos(lat1 * d2r) * Math.sin(lat2 * d2r) - Math.sin(lat1 * d2r) * Math.cos(lat2 * d2r) * Math.cos(dLon);
    return ((Math.atan2(y, x) * 180 / Math.PI) + 360) % 360;
}

const AIRPORTS = [
    { code: 'JFK', city: 'New York', country: 'USA', lat: 40.6413, lng: -73.7781 },
    { code: 'LAX', city: 'Los Angeles', country: 'USA', lat: 33.9425, lng: -118.4081 },
    { code: 'ORD', city: 'Chicago', country: 'USA', lat: 41.9742, lng: -87.9073 },
    { code: 'ATL', city: 'Atlanta', country: 'USA', lat: 33.6407, lng: -84.4277 },
    { code: 'DFW', city: 'Dallas', country: 'USA', lat: 32.8998, lng: -97.0403 },
    { code: 'DEN', city: 'Denver', country: 'USA', lat: 39.8561, lng: -104.6737 },
    { code: 'SFO', city: 'San Francisco', country: 'USA', lat: 37.6213, lng: -122.3790 },
    { code: 'LHR', city: 'London', country: 'UK', lat: 51.4700, lng: -0.4543 },
    { code: 'CDG', city: 'Paris', country: 'France', lat: 49.0097, lng: 2.5479 },
    { code: 'FRA', city: 'Frankfurt', country: 'Germany', lat: 50.0379, lng: 8.5622 },
    { code: 'AMS', city: 'Amsterdam', country: 'Netherlands', lat: 52.3105, lng: 4.7683 },
    { code: 'DXB', city: 'Dubai', country: 'UAE', lat: 25.2532, lng: 55.3657 },
    { code: 'SIN', city: 'Singapore', country: 'Singapore', lat: 1.3644, lng: 103.9915 },
    { code: 'HKG', city: 'Hong Kong', country: 'China', lat: 22.3080, lng: 113.9185 },
    { code: 'NRT', city: 'Tokyo', country: 'Japan', lat: 35.7720, lng: 140.3929 },
    { code: 'ICN', city: 'Seoul', country: 'South Korea', lat: 37.4602, lng: 126.4407 },
    { code: 'PEK', city: 'Beijing', country: 'China', lat: 40.0799, lng: 116.6031 },
    { code: 'DEL', city: 'New Delhi', country: 'India', lat: 28.5562, lng: 77.1000 },
    { code: 'BOM', city: 'Mumbai', country: 'India', lat: 19.0896, lng: 72.8656 },
    { code: 'SYD', city: 'Sydney', country: 'Australia', lat: -33.9461, lng: 151.1772 },
    { code: 'GRU', city: 'São Paulo', country: 'Brazil', lat: -23.4356, lng: -46.4731 },
    { code: 'IST', city: 'Istanbul', country: 'Turkey', lat: 41.2753, lng: 28.7519 },
    { code: 'DOH', city: 'Doha', country: 'Qatar', lat: 25.2731, lng: 51.6081 },
    { code: 'BKK', city: 'Bangkok', country: 'Thailand', lat: 13.6900, lng: 100.7501 },
    { code: 'JNB', city: 'Johannesburg', country: 'South Africa', lat: -26.1392, lng: 28.2460 },
    { code: 'CAI', city: 'Cairo', country: 'Egypt', lat: 30.1219, lng: 31.4056 },
    { code: 'MIA', city: 'Miami', country: 'USA', lat: 25.7959, lng: -80.2870 },
    { code: 'SEA', city: 'Seattle', country: 'USA', lat: 47.4502, lng: -122.3088 },
    { code: 'MEX', city: 'Mexico City', country: 'Mexico', lat: 19.4361, lng: -99.0719 },
    { code: 'SCL', city: 'Santiago', country: 'Chile', lat: -33.3930, lng: -70.7858 },
];
const AIRLINES = [
    { code: 'AAL', name: 'American Airlines' }, { code: 'UAL', name: 'United Airlines' },
    { code: 'DAL', name: 'Delta Air Lines' }, { code: 'BAW', name: 'British Airways' },
    { code: 'DLH', name: 'Lufthansa' }, { code: 'AFR', name: 'Air France' },
    { code: 'UAE', name: 'Emirates' }, { code: 'QTR', name: 'Qatar Airways' },
    { code: 'SIA', name: 'Singapore Airlines' }, { code: 'ANA', name: 'All Nippon Airways' },
    { code: 'AIC', name: 'Air India' }, { code: 'QFA', name: 'Qantas' },
    { code: 'THY', name: 'Turkish Airlines' }, { code: 'KAL', name: 'Korean Air' },
    { code: 'ETH', name: 'Ethiopian Airlines' }, { code: 'TAM', name: 'LATAM Airlines' },
];

// =================== AIRCRAFT DATABASE WITH FULL SPECS ===================
const AIRCRAFT = [
    {
        type: 'B738', name: 'Boeing 737-800', seats: 189, speed: 842,
        specs: {
            manufacturer: 'Boeing', model: '737-800', variant: 'Next Generation',
            icaoCode: 'B738', iataCode: '738',
            length: '39.5 m', wingspan: '35.8 m', height: '12.5 m',
            maxSpeed: '842 km/h', cruiseSpeed: '828 km/h',
            range: '5,765 km', ceiling: '41,000 ft',
            mtow: '79,016 kg', maxFuel: '26,020 L',
            engines: { count: 2, type: 'CFM56-7B26', thrust: '121 kN each' },
            firstFlight: 'July 31, 1997', inService: '1,823 active',
            cockpitCrew: 2, cabinCrew: '4-6',
            cargoVolume: '45.1 m³', wingArea: '125 m²',
            emptyWeight: '41,413 kg', maxPayload: '20,894 kg',
        }
    },
    {
        type: 'B77W', name: 'Boeing 777-300ER', seats: 396, speed: 905,
        specs: {
            manufacturer: 'Boeing', model: '777-300ER', variant: 'Extended Range',
            icaoCode: 'B77W', iataCode: '77W',
            length: '73.9 m', wingspan: '64.8 m', height: '18.5 m',
            maxSpeed: '950 km/h', cruiseSpeed: '905 km/h',
            range: '13,650 km', ceiling: '43,100 ft',
            mtow: '351,534 kg', maxFuel: '181,283 L',
            engines: { count: 2, type: 'GE90-115B', thrust: '512 kN each' },
            firstFlight: 'February 24, 2003', inService: '844 active',
            cockpitCrew: 2, cabinCrew: '10-16',
            cargoVolume: '200.1 m³', wingArea: '436.8 m²',
            emptyWeight: '167,829 kg', maxPayload: '69,853 kg',
        }
    },
    {
        type: 'A320', name: 'Airbus A320', seats: 180, speed: 828,
        specs: {
            manufacturer: 'Airbus', model: 'A320-200', variant: 'CEO',
            icaoCode: 'A320', iataCode: '320',
            length: '37.6 m', wingspan: '36.0 m', height: '11.8 m',
            maxSpeed: '871 km/h', cruiseSpeed: '828 km/h',
            range: '6,150 km', ceiling: '39,800 ft',
            mtow: '78,000 kg', maxFuel: '24,210 L',
            engines: { count: 2, type: 'CFM56-5B4/3', thrust: '120 kN each' },
            firstFlight: 'February 22, 1987', inService: '4,928 active',
            cockpitCrew: 2, cabinCrew: '4-6',
            cargoVolume: '37.4 m³', wingArea: '122.6 m²',
            emptyWeight: '42,600 kg', maxPayload: '16,600 kg',
        }
    },
    {
        type: 'A359', name: 'Airbus A350-900', seats: 325, speed: 903,
        specs: {
            manufacturer: 'Airbus', model: 'A350-900', variant: 'XWB',
            icaoCode: 'A359', iataCode: '359',
            length: '66.8 m', wingspan: '64.7 m', height: '17.1 m',
            maxSpeed: '945 km/h', cruiseSpeed: '903 km/h',
            range: '15,000 km', ceiling: '43,100 ft',
            mtow: '280,000 kg', maxFuel: '141,000 L',
            engines: { count: 2, type: 'Rolls-Royce Trent XWB-84', thrust: '374 kN each' },
            firstFlight: 'June 14, 2013', inService: '580 active',
            cockpitCrew: 2, cabinCrew: '10-14',
            cargoVolume: '136 m³', wingArea: '442 m²',
            emptyWeight: '142,400 kg', maxPayload: '53,300 kg',
        }
    },
    {
        type: 'B789', name: 'Boeing 787-9', seats: 296, speed: 903,
        specs: {
            manufacturer: 'Boeing', model: '787-9', variant: 'Dreamliner',
            icaoCode: 'B789', iataCode: '789',
            length: '62.8 m', wingspan: '60.1 m', height: '17.0 m',
            maxSpeed: '954 km/h', cruiseSpeed: '903 km/h',
            range: '14,140 km', ceiling: '43,000 ft',
            mtow: '254,011 kg', maxFuel: '126,917 L',
            engines: { count: 2, type: 'GEnx-1B74/75', thrust: '330 kN each' },
            firstFlight: 'September 17, 2013', inService: '620 active',
            cockpitCrew: 2, cabinCrew: '8-12',
            cargoVolume: '137 m³', wingArea: '377 m²',
            emptyWeight: '128,850 kg', maxPayload: '53,000 kg',
        }
    },
    {
        type: 'A388', name: 'Airbus A380-800', seats: 555, speed: 903,
        specs: {
            manufacturer: 'Airbus', model: 'A380-800', variant: 'Super Jumbo',
            icaoCode: 'A388', iataCode: '388',
            length: '72.7 m', wingspan: '79.8 m', height: '24.1 m',
            maxSpeed: '945 km/h', cruiseSpeed: '903 km/h',
            range: '15,200 km', ceiling: '43,000 ft',
            mtow: '575,000 kg', maxFuel: '320,000 L',
            engines: { count: 4, type: 'Rolls-Royce Trent 970', thrust: '340 kN each' },
            firstFlight: 'April 27, 2005', inService: '234 active',
            cockpitCrew: 2, cabinCrew: '20-26',
            cargoVolume: '175 m³', wingArea: '845 m²',
            emptyWeight: '277,145 kg', maxPayload: '83,000 kg',
        }
    },
];

// Military aircraft specs
const MILITARY_AIRCRAFT_SPECS = {
    'F-22 Raptor': {
        manufacturer: 'Lockheed Martin', model: 'F-22A', variant: 'Raptor',
        length: '18.9 m', wingspan: '13.6 m', height: '5.1 m',
        maxSpeed: '2,414 km/h (Mach 2.25)', cruiseSpeed: '1,963 km/h (Supercruise)',
        range: '2,960 km', ceiling: '65,000 ft',
        mtow: '38,000 kg', engines: { count: 2, type: 'P&W F119-PW-100', thrust: '156 kN each (w/ afterburner)' },
        firstFlight: 'September 7, 1997', inService: '187 built',
        cockpitCrew: 1, armament: 'AIM-120 AMRAAM, AIM-9 Sidewinder, GBU-32 JDAM, M61A2 20mm',
        stealth: 'RCS < 0.0001 m²', avionics: 'AN/APG-77 AESA Radar',
    },
    'F-35A Lightning II': {
        manufacturer: 'Lockheed Martin', model: 'F-35A', variant: 'Lightning II (CTOL)',
        length: '15.7 m', wingspan: '10.7 m', height: '4.4 m',
        maxSpeed: '1,975 km/h (Mach 1.6)', cruiseSpeed: '1,093 km/h',
        range: '2,220 km', ceiling: '50,000 ft',
        mtow: '31,751 kg', engines: { count: 1, type: 'P&W F135-PW-100', thrust: '191 kN (w/ afterburner)' },
        firstFlight: 'December 15, 2006', inService: '900+ delivered',
        cockpitCrew: 1, armament: 'AIM-120, AIM-9X, GBU-53/B SDB II, GAU-22/A 25mm',
        stealth: 'VLO — RCS classified', avionics: 'AN/APG-81 AESA Radar, DAS 360° IR',
    },
    'B-2 Spirit': {
        manufacturer: 'Northrop Grumman', model: 'B-2A', variant: 'Spirit',
        length: '21.0 m', wingspan: '52.4 m', height: '5.2 m',
        maxSpeed: '1,010 km/h', cruiseSpeed: '900 km/h',
        range: '11,100 km', ceiling: '50,000 ft',
        mtow: '170,600 kg', engines: { count: 4, type: 'GE F118-GE-100', thrust: '77 kN each' },
        firstFlight: 'July 17, 1989', inService: '20 active',
        cockpitCrew: 2, armament: 'B61/B83 nuclear, GBU-57 MOP, JDAM, JSOW',
        stealth: 'Ultra-low observable flying wing', avionics: 'AN/APQ-181 AESA Radar',
    },
};

const FNAMES = ['James','Emma','Liam','Olivia','Noah','Ava','Mason','Sophia','Raj','Yuki','Ahmed','Maria','Wei','Priya','Carlos','Hans','Kenji','Fatima','Pierre','Anna'];
const LNAMES = ['Smith','Johnson','Patel','Kim','Tanaka','Mueller','Garcia','Singh','Chen','Dubois','Santos','Park','Ali','Khan','Costa','Berg','Lee','Nguyen','Martinez','Brown'];

// =================== GENERATE FLIGHTS ===================
let cachedFlights = null;
let cacheTime = 0;
const CACHE_DURATION = 60000; // 60 second cache so flights persist between list & detail clicks

function genFlights() {
    const now = Date.now();
    if (cachedFlights && now - cacheTime < CACHE_DURATION) return cachedFlights;
    const flights = [];
    const DUR = 7 * 3600000;

    for (let i = 0; i < 250; i++) {
        const al = pick(AIRLINES), ac = pick(AIRCRAFT);
        const orig = pick(AIRPORTS);
        let dest = pick(AIRPORTS);
        while (dest.code === orig.code) dest = pick(AIRPORTS);
        const id = genHex();
        const seed = parseInt(id, 16) % 10000;
        const start = now - (seed / 10000) * DUR;
        const dist = greatCircleDist(orig.lat, orig.lng, dest.lat, dest.lng);
        const dur = (dist / (ac.speed * 0.85)) * 3600000;
        const prog = Math.min(0.99, ((now - start) % dur) / dur);
        const pos = interpolate(orig.lat, orig.lng, dest.lat, dest.lng, prog);
        const hdg = bearing(pos.lat, pos.lng, dest.lat, dest.lng);
        const phase = prog < 0.1 ? 'CLIMBING' : prog > 0.85 ? 'DESCENDING' : 'CRUISING';
        const alt = phase === 'CRUISING' ? randInt(30000, 42000) : phase === 'CLIMBING' ? randInt(5000, 30000) : randInt(3000, 15000);
        const spd = phase === 'CRUISING' ? randInt(780, ac.speed) : randInt(250, 600);
        const pax = Math.round(ac.seats * rand(0.6, 0.98));

        flights.push({
            id, icao24: id, callsign: `${al.code}${randInt(100, 9999)}`,
            type: 'COMMERCIAL', airline: al.name, aircraft: ac.name, aircraftType: ac.type,
            aircraftSpecs: ac.specs, // Always include aircraft specs
            origin: { code: orig.code, city: orig.city, country: orig.country, lat: orig.lat, lng: orig.lng },
            destination: { code: dest.code, city: dest.city, country: dest.country, lat: dest.lat, lng: dest.lng },
            latitude: pos.lat, longitude: pos.lng, altitude: alt, speed: spd,
            true_track: hdg, vertical_rate: phase === 'CLIMBING' ? randInt(1000, 3000) : phase === 'DESCENDING' ? randInt(-2500, -800) : randInt(-200, 200),
            origin_country: orig.country, progress: prog, phase, distance: Math.round(dist),
            passengerCount: pax, firstClass: Math.round(pax * 0.05), businessClass: Math.round(pax * 0.12),
            economyClass: pax - Math.round(pax * 0.05) - Math.round(pax * 0.12),
            fuelRemaining: Math.max(8, Math.round((1 - prog * 0.7) * 100)),
            departureTime: new Date(start).toISOString(),
            estimatedArrival: new Date(start + dur).toISOString(),
            registration: `${pick(['N','G-','D-','F-','VT-','JA','B-','A6-','9V-','VH-'])}${randInt(100,9999)}`,
            age: `${randInt(1, 25)} years`,
            totalFlightHours: randInt(5000, 80000),
            totalCycles: randInt(2000, 40000),
            lastMaintenance: new Date(now - randInt(1, 30) * 86400000).toISOString().split('T')[0],
            nextMaintenance: new Date(now + randInt(5, 60) * 86400000).toISOString().split('T')[0],
            seatConfig: `${Math.round(pax * 0.05)}F / ${Math.round(pax * 0.12)}J / ${pax - Math.round(pax * 0.05) - Math.round(pax * 0.12)}Y`,
        });
    }
    // Military
    const milTypes = ['F-22 Raptor','F-35A Lightning II','B-2 Spirit','Su-57 Felon','Eurofighter Typhoon','C-17 Globemaster','MQ-9 Reaper','RQ-4 Global Hawk','J-20 Mighty Dragon','Rafale'];
    const roles = ['PATROL','INTERCEPT','RECON','CAP','RTB','REFUELING'];
    for (let i = 0; i < 15; i++) {
        const milAc = pick(milTypes);
        const milSpecs = MILITARY_AIRCRAFT_SPECS[milAc] || {
            manufacturer: 'Classified', model: milAc, variant: 'Military',
            length: '—', wingspan: '—', height: '—',
            maxSpeed: '2,000+ km/h', cruiseSpeed: '900 km/h',
            range: '3,000+ km', ceiling: '50,000+ ft',
            mtow: '—', engines: { count: 2, type: 'Classified', thrust: 'Classified' },
            firstFlight: 'Classified', inService: 'Classified',
            cockpitCrew: pick([1, 2]), armament: 'Classified', stealth: '—',
        };
        flights.push({
            id: `M${genHex()}`, icao24: `M${genHex()}`, callsign: `GHOST${randInt(1,99)}`,
            type: 'MILITARY', airline: pick(['USAF','RAF','IAF','PLAAF','RuAF','NATO','Armée de l\'Air']),
            aircraft: milAc, aircraftType: 'MIL',
            aircraftSpecs: milSpecs,
            origin: { code: '[REDACTED]', city: '[CLASSIFIED]', country: '[CLASSIFIED]' },
            destination: { code: '[REDACTED]', city: '[CLASSIFIED]', country: '[CLASSIFIED]' },
            latitude: rand(-55, 70), longitude: rand(-170, 170),
            altitude: randInt(8000, 55000), speed: randInt(400, 2200),
            true_track: rand(0, 360), vertical_rate: randInt(-500, 500),
            origin_country: '[CLASSIFIED]', progress: rand(0,1),
            phase: pick(roles), classified: true, passengerCount: randInt(1, 4),
            fuelRemaining: randInt(25, 90),
            registration: `[CLASSIFIED]`,
            age: `[CLASSIFIED]`,
            totalFlightHours: null,
            totalCycles: null,
        });
    }
    // Cargo
    for (let i = 0; i < 20; i++) {
        const o = pick(AIRPORTS); let d = pick(AIRPORTS);
        while (d.code === o.code) d = pick(AIRPORTS);
        const p = rand(0.05, 0.95);
        const pos = interpolate(o.lat, o.lng, d.lat, d.lng, p);
        const cargoAc = pick(['Boeing 747-400F','Boeing 777F','Boeing 767-300F']);
        const cargoSpecs = {
            'Boeing 747-400F': {
                manufacturer: 'Boeing', model: '747-400F', variant: 'Freighter',
                length: '70.7 m', wingspan: '64.4 m', height: '19.4 m',
                maxSpeed: '913 km/h', cruiseSpeed: '860 km/h',
                range: '8,230 km', ceiling: '45,100 ft',
                mtow: '412,775 kg', maxFuel: '216,840 L',
                engines: { count: 4, type: 'GE CF6-80C2B5F', thrust: '276 kN each' },
                firstFlight: 'May 4, 1993', inService: '120 active',
                cockpitCrew: 2, cargoVolume: '858 m³',
                emptyWeight: '178,756 kg', maxPayload: '124,283 kg',
            },
            'Boeing 777F': {
                manufacturer: 'Boeing', model: '777F', variant: 'Freighter',
                length: '63.7 m', wingspan: '64.8 m', height: '18.8 m',
                maxSpeed: '905 km/h', cruiseSpeed: '896 km/h',
                range: '9,070 km', ceiling: '43,100 ft',
                mtow: '347,452 kg', maxFuel: '181,283 L',
                engines: { count: 2, type: 'GE90-110B1', thrust: '489 kN each' },
                firstFlight: 'July 14, 2008', inService: '260 active',
                cockpitCrew: 2, cargoVolume: '653 m³',
                emptyWeight: '145,150 kg', maxPayload: '103,000 kg',
            },
            'Boeing 767-300F': {
                manufacturer: 'Boeing', model: '767-300F', variant: 'Freighter',
                length: '54.9 m', wingspan: '47.6 m', height: '15.9 m',
                maxSpeed: '851 km/h', cruiseSpeed: '800 km/h',
                range: '6,025 km', ceiling: '43,100 ft',
                mtow: '186,880 kg', maxFuel: '91,380 L',
                engines: { count: 2, type: 'GE CF6-80C2B6F', thrust: '262 kN each' },
                firstFlight: 'June 20, 1995', inService: '180 active',
                cockpitCrew: 2, cargoVolume: '438 m³',
                emptyWeight: '86,069 kg', maxPayload: '54,657 kg',
            }
        };
        flights.push({
            id: `C${genHex()}`, icao24: `C${genHex()}`,
            callsign: `${pick(['FDX','UPS','GTI','CLX'])}${randInt(100,999)}`,
            type: 'CARGO', airline: pick(['FedEx','UPS Airlines','Atlas Air','Cargolux']),
            aircraft: cargoAc, aircraftType: 'CGO',
            aircraftSpecs: cargoSpecs[cargoAc] || cargoSpecs['Boeing 777F'],
            origin: { code: o.code, city: o.city, country: o.country, lat: o.lat, lng: o.lng },
            destination: { code: d.code, city: d.city, country: d.country, lat: d.lat, lng: d.lng },
            latitude: pos.lat, longitude: pos.lng,
            altitude: randInt(28000, 42000), speed: randInt(750, 880),
            true_track: bearing(pos.lat, pos.lng, d.lat, d.lng), vertical_rate: randInt(-200, 200),
            origin_country: o.country, progress: p,
            phase: p < 0.15 ? 'CLIMBING' : p > 0.85 ? 'DESCENDING' : 'CRUISING',
            passengerCount: randInt(2, 4), cargoWeight: `${randInt(20, 120)} tonnes`,
            fuelRemaining: randInt(20, 85),
            registration: `${pick(['N','G-','D-','LX-'])}${randInt(100,9999)}`,
            age: `${randInt(2, 30)} years`,
            totalFlightHours: randInt(10000, 90000),
            totalCycles: randInt(5000, 50000),
        });
    }
    // Drones
    for (let i = 0; i < 10; i++) {
        flights.push({
            id: `D${genHex()}`, icao24: `D${genHex()}`, callsign: `DRONE-${randInt(1,200)}`,
            type: 'DRONE', airline: pick(['DJI Survey','Wing Delivery','Amazon Air','Zipline','Skydio']),
            aircraft: pick(['MQ-9B SeaGuardian','Bayraktar TB2','DJI Matrice 300','Hermes 900']), aircraftType: 'UAV',
            aircraftSpecs: {
                manufacturer: 'Various', model: 'UAV Platform', variant: 'Unmanned',
                length: '—', wingspan: '—', height: '—',
                maxSpeed: '400 km/h', cruiseSpeed: '250 km/h',
                range: '1,500 km', ceiling: '45,000 ft',
                mtow: '4,760 kg', engines: { count: 1, type: 'Turboprop / Electric', thrust: 'Variable' },
                firstFlight: 'Various', inService: 'Classified',
                cockpitCrew: 0, armament: 'Surveillance payload',
            },
            origin: { code: 'N/A', city: 'Base', country: 'Various' },
            destination: { code: 'N/A', city: 'Survey Area', country: 'Various' },
            latitude: rand(-45, 55), longitude: rand(-150, 150),
            altitude: randInt(100, 25000), speed: randInt(30, 400),
            true_track: rand(0, 360), vertical_rate: randInt(-100, 100),
            origin_country: 'Various', progress: rand(0, 1),
            phase: pick(['SURVEY','RECON','DELIVERY','MAPPING','LOITER']),
            passengerCount: 0, classified: Math.random() > 0.5,
            fuelRemaining: randInt(15, 95),
            registration: `UAV-${randInt(1000,9999)}`,
        });
    }
    cachedFlights = flights;
    cacheTime = now;
    return flights;
}

function getDetail(id) {
    const flight = genFlights().find(f => f.id === id || f.icao24 === id);
    if (!flight) return null;
    const result = { ...flight };

    // Route path
    if (flight.origin?.lat && flight.destination?.lat) {
        result.routePath = [];
        for (let i = 0; i <= 50; i++) {
            result.routePath.push(interpolate(flight.origin.lat, flight.origin.lng, flight.destination.lat, flight.destination.lng, i / 50));
        }
    }

    // Technical data
    const fuelRem = flight.fuelRemaining || 50;
    result.technical = {
        phase: flight.phase, altitude: flight.altitude, speed: flight.speed,
        verticalRate: flight.vertical_rate, fuelRemaining: fuelRem,
        fuelFlow: `${randInt(2000, 4000)} kg/h`, fuelOnBoard: `${randInt(5000, 80000)} kg`,
        engines: [
            { id: 'ENG-1', status: Math.random() > 0.95 ? 'WARNING' : 'NOMINAL', n1: `${randInt(85, 97)}%`, egt: `${randInt(520, 680)}°C`, oilPressure: `${randInt(35, 65)} PSI` },
            { id: 'ENG-2', status: 'NOMINAL', n1: `${randInt(85, 97)}%`, egt: `${randInt(520, 680)}°C`, oilPressure: `${randInt(35, 65)} PSI` }
        ],
        hydraulics: { sys1: `${randInt(2800, 3200)} PSI`, sys2: `${randInt(2800, 3200)} PSI` },
        electrical: { mainBus: `${randInt(112, 118)}V`, battery: `${randInt(22, 28)}V`, apu: pick(['RUNNING', 'STANDBY']) },
        environmental: { cabinAlt: `${randInt(5000, 8000)} ft`, cabinTemp: `${randInt(20, 24)}°C`, pressure: `${rand(7.5, 8.2).toFixed(1)} PSI` },
        comms: { squawk: `${randInt(1000, 7777)}`, vhf1: `${rand(118, 136.9).toFixed(2)} MHz`, satcom: 'ACTIVE' },
        warnings: Math.random() > 0.85 ? [pick(['APU OIL QTY LOW', 'ANTI-ICE CYCLING', 'FUEL IMBALANCE', 'IFE OFFLINE ROW 24-28'])] : []
    };

    // Always include passenger/crew data — no password required (prototype simulation)
    if (flight.passengerCount > 0 && flight.type !== 'DRONE') {
        result.passengers = [];
        const paxCount = Math.min(flight.passengerCount, 50);
        for (let p = 0; p < paxCount; p++) {
            const cls = p < 5 ? 'First' : p < 15 ? 'Business' : 'Economy';
            result.passengers.push({
                name: `${pick(FNAMES)} ${pick(LNAMES)}`,
                seat: `${Math.ceil((p + 1) / 6)}${'ABCDEF'[p % 6]}`,
                class: cls,
                nationality: pick(['USA','UK','India','Germany','Japan','Brazil','France','China','UAE','Australia','Canada','South Korea','Singapore','Italy','Spain']),
                age: randInt(5, 82),
                meal: pick(['Standard','Vegetarian','Vegan','Halal','Kosher','Gluten-Free']),
                freqFlyer: Math.random() > 0.6 ? `FF${randInt(100000, 999999)}` : null,
                status: pick(['Checked In', 'Boarded', 'Boarded', 'Boarded', 'Boarded']),
                baggage: `${randInt(1, 3)} pc (${randInt(8, 32)} kg)`,
                specialReq: Math.random() > 0.8 ? pick(['Wheelchair', 'Unaccompanied Minor', 'Medical Oxygen', 'Service Animal', 'Extra Legroom']) : null,
            });
        }
        result.crew = [
            { role: 'Captain', name: `${pick(FNAMES)} ${pick(LNAMES)}`, flightHours: randInt(8000, 25000), license: 'ATPL', rating: flight.aircraftType, nationality: pick(['USA','UK','Australia','India','Germany']) },
            { role: 'First Officer', name: `${pick(FNAMES)} ${pick(LNAMES)}`, flightHours: randInt(2000, 15000), license: 'ATPL', rating: flight.aircraftType, nationality: pick(['USA','UK','Canada','Japan','France']) },
            { role: 'Purser', name: `${pick(FNAMES)} ${pick(LNAMES)}`, flightHours: randInt(5000, 20000), license: 'SCC', rating: 'Cabin', nationality: pick(['USA','UK','Singapore','UAE','Thailand']) },
            { role: 'Flight Attendant', name: `${pick(FNAMES)} ${pick(LNAMES)}`, flightHours: randInt(1000, 12000), license: 'SCC', rating: 'Cabin', nationality: pick(['USA','Brazil','India','China','Korea']) },
        ];

        // Cabin summary
        result.cabinSummary = {
            loadFactor: `${randInt(65, 98)}%`,
            infants: randInt(0, 5),
            children: randInt(0, 12),
            wheelchairs: randInt(0, 3),
            specialMeals: randInt(5, 25),
            frequentFlyers: randInt(10, 40),
            connectingPax: randInt(15, 60),
            bagsChecked: randInt(100, 400),
            totalBagWeight: `${randInt(2000, 8000)} kg`,
        };
    }

    // Weather at current position
    const absLat = Math.abs(flight.latitude);
    result.localWeather = {
        temp: Math.round(35 - absLat * 0.6 + rand(-8, 8)),
        humidity: randInt(30, 90),
        wind: `${randInt(5, 40)} kt ${randInt(0, 360)}°`,
        condition: pick(['Clear','Partly Cloudy','Overcast','Rain','Thunderstorm','Fog']),
        visibility: `${randInt(3, 50)} km`,
        turbulence: pick(['None','Light','Moderate','Severe']),
        icing: pick(['None','Light','Moderate'])
    };

    return result;
}

// Weather by coordinates
function genWeather(lat, lng) {
    const absLat = Math.abs(parseFloat(lat));
    const temp = Math.round(35 - absLat * 0.6 + rand(-8, 8));
    return {
        temperature: temp, humidity: randInt(30, 90),
        windSpeed: randInt(0, 45), windDirection: randInt(0, 360),
        condition: pick(['Clear','Partly Cloudy','Overcast','Light Rain','Heavy Rain','Thunderstorm','Fog','Snow']),
        visibility: `${randInt(3, 50)} km`, pressure: randInt(990, 1035),
        cloudCover: randInt(0, 100), precipitation: `${rand(0, 10).toFixed(1)} mm/h`,
        forecast: Array.from({ length: 24 }, (_, i) => ({
            hour: i, temp: Math.round(temp + Math.sin(i / 24 * Math.PI * 2) * 5),
            precipProb: randInt(0, 60)
        }))
    };
}

// Earthquakes
function genQuakes() {
    const zones = [
        { lat: 35.5, lng: 139.8, r: 5 }, { lat: -33.4, lng: -70.6, r: 8 },
        { lat: 37.8, lng: -122.4, r: 3 }, { lat: 19.4, lng: -99.1, r: 4 },
        { lat: -6.2, lng: 106.8, r: 6 }, { lat: 38.7, lng: 20.7, r: 4 },
        { lat: 39.9, lng: 32.9, r: 5 }, { lat: 14.6, lng: 121.0, r: 4 },
        { lat: 61.2, lng: -149.9, r: 6 }, { lat: -41.3, lng: 174.8, r: 4 },
        { lat: 36.2, lng: 59.6, r: 5 }, { lat: 0.8, lng: -77.7, r: 4 },
        { lat: -15.4, lng: -75.1, r: 5 }, { lat: 28.2, lng: 84.7, r: 4 },
    ];
    return zones.map(z => ({
        id: genHex(), lat: z.lat + rand(-z.r, z.r), lng: z.lng + rand(-z.r, z.r),
        depth: randInt(1, 300), magnitude: rand(1.0, 7.5),
        time: new Date(Date.now() - randInt(0, 86400000)).toISOString()
    }));
}

// Satellites
function genSatellites() {
    return Array.from({ length: 50 }, (_, i) => ({
        id: `SAT${i}`, name: pick(['ISS','Hubble','Starlink','GPS-IIF','GOES-16','Landsat-9','WorldView-4','Sentinel-2','ALOS-2','TerraSAR-X']),
        latitude: rand(-70, 70), longitude: rand(-180, 180),
        altitude: randInt(200, 36000), velocity: randInt(7000, 28000),
        type: pick(['Communication','Navigation','Earth Observation','Scientific','Military Recon']),
        status: pick(['ACTIVE','STANDBY','MANEUVERING'])
    }));
}

// =================== API ROUTES ===================
app.get('/api/flights', (req, res) => res.json(genFlights()));
app.get('/api/flights/:id', (req, res) => {
    const detail = getDetail(req.params.id);
    detail ? res.json(detail) : res.status(404).json({ error: 'Flight not found' });
});
app.post('/api/flight-auth', (req, res) => {
    const { flightId } = req.body;
    const detail = getDetail(flightId);
    detail ? res.json(detail) : res.status(404).json({ error: 'Flight not found' });
});
app.get('/api/weather/:lat/:lng', (req, res) => res.json(genWeather(req.params.lat, req.params.lng)));
app.get('/api/weather', (req, res) => res.json(genWeather(40.7, -74.0)));
app.get('/api/earthquakes', (req, res) => res.json(genQuakes()));
app.get('/api/satellites', (req, res) => res.json(genSatellites()));
app.get('/api/security', (req, res) => res.json({
    firewallStatus: 'ACTIVE', encryptionLevel: 'AES-256-GCM',
    blockedAttempts: randInt(200, 800), activeSessions: randInt(5, 20),
    lastBreach: 'NONE', intrusionAlerts: Array.from({ length: randInt(3, 8) }, () => ({
        id: genHex(), type: pick(['PORT_SCAN','BRUTE_FORCE','SQL_INJECT','MAN_IN_MIDDLE','DDoS']),
        sourceIP: `${randInt(1,255)}.${randInt(0,255)}.${randInt(0,255)}.${randInt(1,254)}`,
        severity: pick(['LOW','MEDIUM','HIGH','CRITICAL']), status: pick(['BLOCKED','MONITORED']),
        time: new Date(Date.now() - randInt(0, 3600000)).toISOString()
    }))
}));
app.get('/api/signals', (req, res) => res.json(Array.from({ length: randInt(5, 12) }, () => ({
    id: genHex(), type: pick(['ENCRYPTED_BURST','CELLULAR','SAT_DOWNLINK','RADIO','RADAR','WIFI']),
    frequency: randInt(400, 6000), strength: randInt(10, 95), bearing: randInt(0, 360),
    classification: pick(['CIVILIAN','MILITARY','UNKNOWN','HOSTILE'])
}))));
app.get('/api/intel-mesh', (req, res) => res.json({
    nodesOnline: randInt(180, 256), totalNodes: 256,
    threatLevel: pick(['NOMINAL','ELEVATED','HIGH','CRITICAL']),
    networkLoad: `${randInt(30, 85)}%`, uptime: `${randInt(90, 99)}.${randInt(0, 9)}%`,
    dataProcessed: `${randInt(1, 50)} TB/s`
}));
app.get('/api/cctv', (req, res) => res.json(Array.from({ length: 76 }, (_, i) => ({
    id: `CAM-${String(i + 1).padStart(3, '0')}`,
    location: pick(['Gate A1','Terminal 2','Runway 28L','Cargo Bay','Perimeter North','Tower','Hangar 7','Fuel Depot']),
    status: Math.random() > 0.1 ? 'ONLINE' : 'OFFLINE',
    resolution: pick(['1080p','4K','720p']), fps: pick([24, 30, 60])
}))));

// =================== WEBSOCKET ===================
io.on('connection', (socket) => {
    console.log('[WS] Client connected');
    const flightInterval = setInterval(() => {
        const flights = genFlights();
        socket.emit('flight_update', flights.slice(0, 5).map(f => ({ id: f.id, lat: f.latitude, lng: f.longitude, alt: f.altitude, hdg: f.true_track })));
    }, 10000);
    const eventInterval = setInterval(() => {
        socket.emit('strategic_event', {
            type: pick(['SIGNAL_INTERCEPT','EARTHQUAKE','INTRUSION','WEATHER_ALERT','AIRCRAFT_EMERGENCY']),
            data: { message: pick(['New signal detected','Seismic activity','Perimeter breach','Severe weather','Squawk 7700']), severity: pick(['INFO','WARNING','CRITICAL']), time: new Date().toISOString() }
        });
    }, 20000);
    socket.on('disconnect', () => { clearInterval(flightInterval); clearInterval(eventInterval); });
});

// =================== START ===================
const PORT = process.env.PORT || 3001;
httpServer.listen(PORT, '0.0.0.0', () => {
    console.log(`
╔══════════════════════════════════════════════════════╗
║    W O R L D V I E W   —   S E R V E R              ║
║    Production: Port ${PORT}                           ║
║    Local: http://localhost:${PORT}                   ║
╚══════════════════════════════════════════════════════╝
    `);
});
