// ==================================================================
// WORLDVIEW — Fully Simulated Flight & World Data Generator
// Zero external APIs. 100% code-generated prototype.
// ==================================================================

// =================== AIRPORT DATABASE ===================
const AIRPORTS = [
    { code: 'JFK', name: 'John F. Kennedy International', city: 'New York', country: 'USA', lat: 40.6413, lng: -73.7781 },
    { code: 'LAX', name: 'Los Angeles International', city: 'Los Angeles', country: 'USA', lat: 33.9425, lng: -118.4081 },
    { code: 'ORD', name: "O'Hare International", city: 'Chicago', country: 'USA', lat: 41.9742, lng: -87.9073 },
    { code: 'ATL', name: 'Hartsfield-Jackson International', city: 'Atlanta', country: 'USA', lat: 33.6407, lng: -84.4277 },
    { code: 'DFW', name: 'Dallas/Fort Worth International', city: 'Dallas', country: 'USA', lat: 32.8998, lng: -97.0403 },
    { code: 'DEN', name: 'Denver International', city: 'Denver', country: 'USA', lat: 39.8561, lng: -104.6737 },
    { code: 'SFO', name: 'San Francisco International', city: 'San Francisco', country: 'USA', lat: 37.6213, lng: -122.3790 },
    { code: 'SEA', name: 'Seattle-Tacoma International', city: 'Seattle', country: 'USA', lat: 47.4502, lng: -122.3088 },
    { code: 'MIA', name: 'Miami International', city: 'Miami', country: 'USA', lat: 25.7959, lng: -80.2870 },
    { code: 'BOS', name: 'Logan International', city: 'Boston', country: 'USA', lat: 42.3656, lng: -71.0096 },
    { code: 'LHR', name: 'Heathrow', city: 'London', country: 'UK', lat: 51.4700, lng: -0.4543 },
    { code: 'CDG', name: 'Charles de Gaulle', city: 'Paris', country: 'France', lat: 49.0097, lng: 2.5479 },
    { code: 'FRA', name: 'Frankfurt Airport', city: 'Frankfurt', country: 'Germany', lat: 50.0379, lng: 8.5622 },
    { code: 'AMS', name: 'Schiphol', city: 'Amsterdam', country: 'Netherlands', lat: 52.3105, lng: 4.7683 },
    { code: 'MAD', name: 'Adolfo Suárez Madrid–Barajas', city: 'Madrid', country: 'Spain', lat: 40.4983, lng: -3.5676 },
    { code: 'FCO', name: 'Leonardo da Vinci–Fiumicino', city: 'Rome', country: 'Italy', lat: 41.8003, lng: 12.2389 },
    { code: 'IST', name: 'Istanbul Airport', city: 'Istanbul', country: 'Turkey', lat: 41.2753, lng: 28.7519 },
    { code: 'DXB', name: 'Dubai International', city: 'Dubai', country: 'UAE', lat: 25.2532, lng: 55.3657 },
    { code: 'DOH', name: 'Hamad International', city: 'Doha', country: 'Qatar', lat: 25.2731, lng: 51.6081 },
    { code: 'SIN', name: 'Changi Airport', city: 'Singapore', country: 'Singapore', lat: 1.3644, lng: 103.9915 },
    { code: 'HKG', name: 'Hong Kong International', city: 'Hong Kong', country: 'China', lat: 22.3080, lng: 113.9185 },
    { code: 'NRT', name: 'Narita International', city: 'Tokyo', country: 'Japan', lat: 35.7720, lng: 140.3929 },
    { code: 'ICN', name: 'Incheon International', city: 'Seoul', country: 'South Korea', lat: 37.4602, lng: 126.4407 },
    { code: 'PEK', name: 'Beijing Capital International', city: 'Beijing', country: 'China', lat: 40.0799, lng: 116.6031 },
    { code: 'BKK', name: 'Suvarnabhumi', city: 'Bangkok', country: 'Thailand', lat: 13.6900, lng: 100.7501 },
    { code: 'DEL', name: 'Indira Gandhi International', city: 'New Delhi', country: 'India', lat: 28.5562, lng: 77.1000 },
    { code: 'BOM', name: 'Chhatrapati Shivaji Maharaj', city: 'Mumbai', country: 'India', lat: 19.0896, lng: 72.8656 },
    { code: 'SYD', name: 'Sydney Kingsford Smith', city: 'Sydney', country: 'Australia', lat: -33.9461, lng: 151.1772 },
    { code: 'MEL', name: 'Melbourne Airport', city: 'Melbourne', country: 'Australia', lat: -37.6690, lng: 144.8410 },
    { code: 'GRU', name: 'São Paulo–Guarulhos', city: 'São Paulo', country: 'Brazil', lat: -23.4356, lng: -46.4731 },
    { code: 'EZE', name: 'Ministro Pistarini', city: 'Buenos Aires', country: 'Argentina', lat: -34.8222, lng: -58.5358 },
    { code: 'JNB', name: 'O.R. Tambo International', city: 'Johannesburg', country: 'South Africa', lat: -26.1392, lng: 28.2460 },
    { code: 'CAI', name: 'Cairo International', city: 'Cairo', country: 'Egypt', lat: 30.1219, lng: 31.4056 },
    { code: 'NBO', name: 'Jomo Kenyatta International', city: 'Nairobi', country: 'Kenya', lat: -1.3192, lng: 36.9278 },
    { code: 'ADD', name: 'Bole International', city: 'Addis Ababa', country: 'Ethiopia', lat: 8.9779, lng: 38.7993 },
    { code: 'MUC', name: 'Munich Airport', city: 'Munich', country: 'Germany', lat: 48.3538, lng: 11.7861 },
    { code: 'ZRH', name: 'Zurich Airport', city: 'Zurich', country: 'Switzerland', lat: 47.4647, lng: 8.5492 },
    { code: 'CPH', name: 'Copenhagen Airport', city: 'Copenhagen', country: 'Denmark', lat: 55.6180, lng: 12.6508 },
    { code: 'ARN', name: 'Stockholm Arlanda', city: 'Stockholm', country: 'Sweden', lat: 59.6519, lng: 17.9186 },
    { code: 'HEL', name: 'Helsinki-Vantaa', city: 'Helsinki', country: 'Finland', lat: 60.3172, lng: 24.9633 },
    { code: 'KUL', name: 'Kuala Lumpur International', city: 'Kuala Lumpur', country: 'Malaysia', lat: 2.7456, lng: 101.7099 },
    { code: 'CGK', name: 'Soekarno-Hatta International', city: 'Jakarta', country: 'Indonesia', lat: -6.1256, lng: 106.6558 },
    { code: 'MEX', name: 'Mexico City International', city: 'Mexico City', country: 'Mexico', lat: 19.4361, lng: -99.0719 },
    { code: 'SCL', name: 'Arturo Merino Benítez', city: 'Santiago', country: 'Chile', lat: -33.3930, lng: -70.7858 },
    { code: 'LIM', name: 'Jorge Chávez International', city: 'Lima', country: 'Peru', lat: -12.0219, lng: -77.1143 },
    { code: 'BOG', name: 'El Dorado International', city: 'Bogotá', country: 'Colombia', lat: 4.7016, lng: -74.1469 },
];

// =================== AIRLINES ===================
const AIRLINES = [
    { icao: 'AAL', name: 'American Airlines', callsign: 'AMERICAN', country: 'USA' },
    { icao: 'UAL', name: 'United Airlines', callsign: 'UNITED', country: 'USA' },
    { icao: 'DAL', name: 'Delta Air Lines', callsign: 'DELTA', country: 'USA' },
    { icao: 'SWA', name: 'Southwest Airlines', callsign: 'SOUTHWEST', country: 'USA' },
    { icao: 'BAW', name: 'British Airways', callsign: 'SPEEDBIRD', country: 'UK' },
    { icao: 'DLH', name: 'Lufthansa', callsign: 'LUFTHANSA', country: 'Germany' },
    { icao: 'AFR', name: 'Air France', callsign: 'AIRFRANS', country: 'France' },
    { icao: 'KLM', name: 'KLM Royal Dutch', callsign: 'KLM', country: 'Netherlands' },
    { icao: 'UAE', name: 'Emirates', callsign: 'EMIRATES', country: 'UAE' },
    { icao: 'QTR', name: 'Qatar Airways', callsign: 'QATARI', country: 'Qatar' },
    { icao: 'SIA', name: 'Singapore Airlines', callsign: 'SINGAPORE', country: 'Singapore' },
    { icao: 'CPA', name: 'Cathay Pacific', callsign: 'CATHAY', country: 'Hong Kong' },
    { icao: 'ANA', name: 'All Nippon Airways', callsign: 'ALL NIPPON', country: 'Japan' },
    { icao: 'JAL', name: 'Japan Airlines', callsign: 'JAPAN AIR', country: 'Japan' },
    { icao: 'KAL', name: 'Korean Air', callsign: 'KOREAN AIR', country: 'South Korea' },
    { icao: 'AIC', name: 'Air India', callsign: 'AIRINDIA', country: 'India' },
    { icao: 'QFA', name: 'Qantas', callsign: 'QANTAS', country: 'Australia' },
    { icao: 'ETH', name: 'Ethiopian Airlines', callsign: 'ETHIOPIAN', country: 'Ethiopia' },
    { icao: 'THY', name: 'Turkish Airlines', callsign: 'TURKISH', country: 'Turkey' },
    { icao: 'IBE', name: 'Iberia', callsign: 'IBERIA', country: 'Spain' },
    { icao: 'AZA', name: 'ITA Airways', callsign: 'ITARROW', country: 'Italy' },
    { icao: 'TAM', name: 'LATAM Airlines', callsign: 'TAM', country: 'Brazil' },
    { icao: 'AMX', name: 'Aeromexico', callsign: 'AEROMEXICO', country: 'Mexico' },
    { icao: 'SAA', name: 'South African Airways', callsign: 'SPRINGBOK', country: 'South Africa' },
];

const AIRCRAFT_TYPES = [
    { type: 'B738', name: 'Boeing 737-800', seats: 189, range: 5400, cruiseAlt: 35000, cruiseSpeed: 842, fuelCap: 26020, engines: 'CFM56-7B', engineCount: 2 },
    { type: 'B77W', name: 'Boeing 777-300ER', seats: 396, range: 13650, cruiseAlt: 43000, cruiseSpeed: 905, fuelCap: 181300, engines: 'GE90-115B', engineCount: 2 },
    { type: 'A320', name: 'Airbus A320-200', seats: 180, range: 6100, cruiseAlt: 39000, cruiseSpeed: 828, fuelCap: 24210, engines: 'CFM56-5A', engineCount: 2 },
    { type: 'A359', name: 'Airbus A350-900', seats: 325, range: 15000, cruiseAlt: 43000, cruiseSpeed: 903, fuelCap: 141000, engines: 'Rolls-Royce Trent XWB', engineCount: 2 },
    { type: 'B789', name: 'Boeing 787-9 Dreamliner', seats: 296, range: 14140, cruiseAlt: 43000, cruiseSpeed: 903, fuelCap: 126920, engines: 'GEnx-1B', engineCount: 2 },
    { type: 'A388', name: 'Airbus A380-800', seats: 555, range: 14800, cruiseAlt: 43000, cruiseSpeed: 903, fuelCap: 320000, engines: 'Rolls-Royce Trent 900', engineCount: 4 },
    { type: 'B744', name: 'Boeing 747-400', seats: 416, range: 13450, cruiseAlt: 45000, cruiseSpeed: 913, fuelCap: 216840, engines: 'CF6-80C2', engineCount: 4 },
    { type: 'E190', name: 'Embraer E190', seats: 114, range: 4500, cruiseAlt: 39000, cruiseSpeed: 829, fuelCap: 12930, engines: 'CF34-10E', engineCount: 2 },
    { type: 'A321', name: 'Airbus A321neo', seats: 244, range: 7400, cruiseAlt: 39000, cruiseSpeed: 828, fuelCap: 32940, engines: 'PW1100G', engineCount: 2 },
    { type: 'B772', name: 'Boeing 777-200', seats: 314, range: 9700, cruiseAlt: 43000, cruiseSpeed: 905, fuelCap: 171170, engines: 'PW4090', engineCount: 2 },
];

const MILITARY_AIRCRAFT = [
    { type: 'F22', name: 'F-22 Raptor', role: 'Air Superiority Fighter', speed: 2414, ceiling: 65000, weapons: 'AIM-120 AMRAAM, AIM-9 Sidewinder, GBU-32 JDAM' },
    { type: 'F35A', name: 'F-35A Lightning II', role: 'Stealth Multirole', speed: 1960, ceiling: 50000, weapons: 'AIM-120, GBU-12, GBU-31' },
    { type: 'B2', name: 'B-2 Spirit', role: 'Strategic Stealth Bomber', speed: 1010, ceiling: 50000, weapons: 'B61, B83, GBU-31, AGM-158' },
    { type: 'C17', name: 'C-17 Globemaster III', role: 'Strategic Transport', speed: 830, ceiling: 45000, weapons: 'N/A (Transport)' },
    { type: 'KC135', name: 'KC-135 Stratotanker', role: 'Aerial Refueling', speed: 933, ceiling: 50000, weapons: 'N/A (Tanker)' },
    { type: 'SU57', name: 'Sukhoi Su-57 Felon', role: 'Stealth Air Superiority', speed: 2600, ceiling: 65000, weapons: 'R-77, R-73, Kh-59MK2' },
    { type: 'J20', name: 'Chengdu J-20', role: 'Stealth Fighter', speed: 2100, ceiling: 60000, weapons: 'PL-15, PL-10' },
    { type: 'EF2K', name: 'Eurofighter Typhoon', role: 'Multirole Fighter', speed: 2495, ceiling: 65000, weapons: 'AIM-120, IRIS-T, Paveway' },
    { type: 'RQ4', name: 'RQ-4 Global Hawk', role: 'Recon UAV', speed: 575, ceiling: 60000, weapons: 'ISR Sensors Only' },
    { type: 'MQ9', name: 'MQ-9 Reaper', role: 'Combat UAV', speed: 482, ceiling: 50000, weapons: 'AGM-114 Hellfire, GBU-12' },
];

const FIRST_NAMES = ['James', 'Emma', 'Liam', 'Olivia', 'Noah', 'Ava', 'William', 'Sophia', 'Oliver', 'Isabella',
    'Elijah', 'Mia', 'Lucas', 'Charlotte', 'Mason', 'Amelia', 'Logan', 'Harper', 'Alexander', 'Evelyn',
    'Ethan', 'Abigail', 'Jacob', 'Emily', 'Michael', 'Elizabeth', 'Daniel', 'Sofia', 'Henry', 'Avery',
    'Sebastian', 'Ella', 'Jack', 'Madison', 'Aiden', 'Scarlett', 'Owen', 'Grace', 'Samuel', 'Chloe',
    'Raj', 'Priya', 'Wei', 'Yuki', 'Mohammed', 'Fatima', 'Carlos', 'Maria', 'Pierre', 'Sophie',
    'Hans', 'Anna', 'Kenji', 'Sakura', 'Ahmed', 'Layla', 'Dmitri', 'Natasha', 'Chen', 'Lin'];

const LAST_NAMES = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez',
    'Hernandez', 'Lopez', 'Wilson', 'Anderson', 'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin', 'Lee',
    'Patel', 'Kim', 'Tanaka', 'Mueller', 'Dubois', 'Santos', 'Johansson', 'Ivanov', 'Chen', 'Singh',
    'Park', 'Nguyen', 'Ali', 'Khan', 'Yamamoto', 'Petrov', 'Schmidt', 'Fernandez', 'Costa', 'Berg'];

// =================== MATH HELPERS ===================
function rand(min, max) { return Math.random() * (max - min) + min; }
function randInt(min, max) { return Math.floor(rand(min, max + 1)); }
function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
function genICAO24() { return Math.random().toString(16).slice(2, 8); }
function greatCircleDist(lat1, lon1, lat2, lon2) {
    const R = 6371;
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = Math.sin(dLat / 2) ** 2 + Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLon / 2) ** 2;
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}
function interpolateGreatCircle(lat1, lon1, lat2, lon2, frac) {
    const d2r = Math.PI / 180;
    const r2d = 180 / Math.PI;
    const φ1 = lat1 * d2r, λ1 = lon1 * d2r, φ2 = lat2 * d2r, λ2 = lon2 * d2r;
    const d = 2 * Math.asin(Math.sqrt(Math.sin((φ2 - φ1) / 2) ** 2 + Math.cos(φ1) * Math.cos(φ2) * Math.sin((λ2 - λ1) / 2) ** 2));
    if (d < 0.0001) return { lat: lat1, lng: lon1 };
    const A = Math.sin((1 - frac) * d) / Math.sin(d);
    const B = Math.sin(frac * d) / Math.sin(d);
    const x = A * Math.cos(φ1) * Math.cos(λ1) + B * Math.cos(φ2) * Math.cos(λ2);
    const y = A * Math.cos(φ1) * Math.sin(λ1) + B * Math.cos(φ2) * Math.sin(λ2);
    const z = A * Math.sin(φ1) + B * Math.sin(φ2);
    return { lat: Math.atan2(z, Math.sqrt(x ** 2 + y ** 2)) * r2d, lng: Math.atan2(y, x) * r2d };
}
function bearing(lat1, lon1, lat2, lon2) {
    const d2r = Math.PI / 180;
    const dLon = (lon2 - lon1) * d2r;
    const y = Math.sin(dLon) * Math.cos(lat2 * d2r);
    const x = Math.cos(lat1 * d2r) * Math.sin(lat2 * d2r) - Math.sin(lat1 * d2r) * Math.cos(lat2 * d2r) * Math.cos(dLon);
    return ((Math.atan2(y, x) * 180 / Math.PI) + 360) % 360;
}

// =================== FLIGHT GENERATOR ===================
function generatePassengers(count) {
    const passengers = [];
    const classes = ['First', 'Business', 'Premium Economy', 'Economy'];
    for (let i = 0; i < count; i++) {
        const cls = i < count * 0.05 ? 'First' : i < count * 0.15 ? 'Business' : i < count * 0.25 ? 'Premium Economy' : 'Economy';
        passengers.push({
            name: `${pick(FIRST_NAMES)} ${pick(LAST_NAMES)}`,
            seat: `${Math.ceil((i + 1) / 6)}${'ABCDEF'[i % 6]}`,
            class: cls,
            nationality: pick(['USA', 'UK', 'India', 'Germany', 'Japan', 'Brazil', 'Australia', 'Canada', 'France', 'China']),
            age: randInt(5, 82),
            checkedBags: randInt(0, 3),
            meal: pick(['Standard', 'Vegetarian', 'Vegan', 'Halal', 'Kosher', 'Gluten-Free', 'No Meal']),
            frequentFlyer: Math.random() > 0.7 ? `FF${randInt(100000, 999999)}` : null,
            specialAssist: Math.random() > 0.95 ? pick(['Wheelchair', 'Unaccompanied Minor', 'Oxygen']) : null
        });
    }
    return passengers;
}

function generateTechnicalData(aircraft, progress) {
    const phase = progress < 0.05 ? 'TAXI' : progress < 0.12 ? 'TAKEOFF' : progress < 0.25 ? 'CLIMBING' :
        progress < 0.75 ? 'CRUISING' : progress < 0.90 ? 'DESCENDING' : progress < 0.97 ? 'APPROACH' : 'LANDING';
    const fuelBurn = progress * 0.75 + Math.random() * 0.05;
    const fuelRemaining = Math.max(5, Math.round((1 - fuelBurn) * 100));
    const hasIssue = Math.random() > 0.92;
    return {
        phase,
        altitude: phase === 'CRUISING' ? aircraft.cruiseAlt + randInt(-2000, 2000) :
            phase === 'CLIMBING' ? randInt(5000, aircraft.cruiseAlt) :
                phase === 'DESCENDING' ? randInt(3000, 20000) :
                    phase === 'APPROACH' ? randInt(1000, 5000) : randInt(0, 500),
        speed: phase === 'CRUISING' ? aircraft.cruiseSpeed + randInt(-30, 30) :
            phase === 'CLIMBING' ? randInt(350, 600) :
                phase === 'DESCENDING' ? randInt(300, 500) : randInt(50, 250),
        verticalRate: phase === 'CLIMBING' ? randInt(1500, 3500) :
            phase === 'DESCENDING' ? randInt(-3000, -1000) :
                phase === 'CRUISING' ? randInt(-200, 200) : 0,
        fuelRemaining,
        fuelFlow: phase === 'CRUISING' ? `${randInt(2200, 3800)} kg/h` : `${randInt(800, 5500)} kg/h`,
        fuelOnBoard: `${Math.round(aircraft.fuelCap * fuelRemaining / 100)} kg`,
        engines: Array.from({ length: aircraft.engineCount }, (_, i) => ({
            id: `ENG-${i + 1}`,
            type: aircraft.engines,
            status: Math.random() > 0.98 ? 'WARNING' : 'NOMINAL',
            n1: `${randInt(85, 97)}%`,
            egt: `${randInt(520, 680)}°C`,
            oilPressure: `${randInt(35, 65)} PSI`,
            oilTemp: `${randInt(75, 110)}°C`,
            vibration: `${(Math.random() * 2).toFixed(1)} mm/s`
        })),
        hydraulics: {
            system1: Math.random() > 0.97 ? 'LOW PRESS' : `${randInt(2800, 3200)} PSI`,
            system2: `${randInt(2800, 3200)} PSI`,
            system3: `${randInt(2800, 3200)} PSI`
        },
        electrical: {
            mainBus: `${randInt(112, 118)}V`,
            battery: `${randInt(22, 28)}V`,
            apu: Math.random() > 0.5 ? 'RUNNING' : 'STANDBY',
            generators: 'ALL ONLINE'
        },
        environmental: {
            cabinAlt: `${randInt(5000, 8000)} ft`,
            cabinPressure: `${(rand(7.5, 8.2)).toFixed(1)} PSI`,
            cabinTemp: `${randInt(20, 24)}°C`,
            oxygenFlow: 'NORMAL'
        },
        warnings: hasIssue ? [pick([
            'MINOR: Lavatory smoke detector intermittent',
            'ADVISORY: Anti-ice system cycling',
            'CAUTION: APU oil quantity low',
            'MINOR: IFE system row 24-28 offline',
            'ADVISORY: Left pack temperature high',
            'CAUTION: Fuel imbalance detected - crossfeed recommended'
        ])] : [],
        flightComputer: { autopilot: 'ENGAGED', fms: 'ACTIVE', tcas: 'TA/RA', gpws: 'ARMED', autoThrottle: phase === 'CRUISING' ? 'SPD' : 'N1' },
        comms: { vhf1: `${(rand(118, 136.9)).toFixed(2)} MHz`, vhf2: `${(rand(118, 136.9)).toFixed(2)} MHz`, satcom: 'IRIDIUM LINK', acars: 'ACTIVE', squawk: `${randInt(1000, 7777)}` }
    };
}

// =================== WEATHER GENERATOR ===================
function generateWeather(lat, lng) {
    const absLat = Math.abs(lat);
    const baseTemp = 35 - absLat * 0.6 + rand(-8, 8);
    const humid = absLat > 50 ? randInt(50, 90) : absLat < 20 ? randInt(60, 95) : randInt(30, 80);
    const conditions = ['Clear', 'Partly Cloudy', 'Overcast', 'Light Rain', 'Heavy Rain', 'Thunderstorm', 'Fog', 'Snow', 'Haze', 'Drizzle'];
    const weights = absLat > 50 ? [15, 20, 25, 15, 5, 2, 5, 10, 3, 5] : [30, 25, 15, 10, 5, 5, 3, 0, 5, 2];
    const totalW = weights.reduce((a, b) => a + b);
    let r = Math.random() * totalW, acc = 0, condition = conditions[0];
    for (let i = 0; i < weights.length; i++) {
        acc += weights[i]; if (r < acc) { condition = conditions[i]; break; }
    }
    return {
        temperature: Math.round(baseTemp),
        humidity: humid,
        windSpeed: randInt(0, 45),
        windDirection: randInt(0, 360),
        condition,
        visibility: condition === 'Fog' ? `${rand(0.1, 2).toFixed(1)} km` : condition.includes('Rain') ? `${randInt(3, 8)} km` : `${randInt(10, 50)} km`,
        pressure: randInt(990, 1035),
        cloudCover: condition === 'Clear' ? randInt(0, 10) : condition === 'Overcast' ? randInt(80, 100) : randInt(20, 70),
        dewPoint: Math.round(baseTemp - rand(2, 15)),
        uvIndex: condition === 'Clear' ? randInt(3, 11) : randInt(0, 4),
        precipitation: condition.includes('Rain') ? `${rand(0.5, 25).toFixed(1)} mm/h` : condition === 'Snow' ? `${rand(0.5, 8).toFixed(1)} cm/h` : '0 mm/h',
        forecast: Array.from({ length: 24 }, (_, i) => ({
            hour: i, temp: Math.round(baseTemp + Math.sin(i / 24 * Math.PI * 2) * 5),
            condition: pick(conditions.slice(0, 6)), precipProb: randInt(0, 60)
        }))
    };
}

// =================== EARTHQUAKE GENERATOR ===================
function generateEarthquakes() {
    const zones = [
        { lat: 35.5, lng: 139.8, name: 'Tokyo, Japan', radius: 5 },
        { lat: -33.4, lng: -70.6, name: 'Santiago, Chile', radius: 8 },
        { lat: 37.8, lng: -122.4, name: 'San Francisco, USA', radius: 3 },
        { lat: 19.4, lng: -99.1, name: 'Mexico City, Mexico', radius: 4 },
        { lat: 28.6, lng: 77.2, name: 'Delhi, India', radius: 5 },
        { lat: -6.2, lng: 106.8, name: 'Jakarta, Indonesia', radius: 6 },
        { lat: 38.7, lng: 20.7, name: 'Greece', radius: 4 },
        { lat: 39.9, lng: 32.9, name: 'Turkey', radius: 5 },
        { lat: -4.0, lng: 122.0, name: 'Sulawesi, Indonesia', radius: 3 },
        { lat: 14.6, lng: 121.0, name: 'Manila, Philippines', radius: 4 },
        { lat: 61.2, lng: -149.9, name: 'Alaska, USA', radius: 6 },
        { lat: -41.3, lng: 174.8, name: 'Wellington, NZ', radius: 4 },
        { lat: 36.2, lng: 59.6, name: 'Iran', radius: 5 },
        { lat: 0.8, lng: -77.7, name: 'Ecuador', radius: 4 },
        { lat: -15.4, lng: -75.1, name: 'Peru', radius: 5 },
    ];
    return zones.map(z => ({
        id: genICAO24(),
        lat: z.lat + rand(-z.radius, z.radius),
        lng: z.lng + rand(-z.radius, z.radius),
        depth: randInt(1, 300),
        magnitude: rand(1.0, 7.5),
        location: z.name,
        time: new Date(Date.now() - randInt(0, 86400000)).toISOString()
    }));
}

// =================== MAIN GENERATOR ===================
let GLOBAL_FLIGHTS = null;
const ROUTE_DURATION_MS = 8 * 60 * 60 * 1000; // 8 hours avg flight

function initializeFlights() {
    const flights = [];
    const now = Date.now();

    // Generate 250 commercial flights
    for (let i = 0; i < 250; i++) {
        const airline = pick(AIRLINES);
        const aircraft = pick(AIRCRAFT_TYPES);
        const origin = pick(AIRPORTS);
        let dest = pick(AIRPORTS);
        while (dest.code === origin.code) dest = pick(AIRPORTS);
        const flightNum = `${airline.icao}${randInt(100, 9999)}`;
        const icao24 = genICAO24();
        const seed = parseInt(icao24, 16) % 10000;
        const startTime = now - (seed / 10000) * ROUTE_DURATION_MS;
        const elapsed = now - startTime;
        const dist = greatCircleDist(origin.lat, origin.lng, dest.lat, dest.lng);
        const durationMs = (dist / (aircraft.cruiseSpeed * 0.9)) * 3600000;
        const progress = Math.min(0.99, (elapsed % durationMs) / durationMs);
        const pos = interpolateGreatCircle(origin.lat, origin.lng, dest.lat, dest.lng, progress);
        const hdg = bearing(pos.lat, pos.lng, dest.lat, dest.lng);
        const paxCount = Math.round(aircraft.seats * rand(0.65, 0.98));
        const tech = generateTechnicalData(aircraft, progress);

        flights.push({
            id: icao24, icao24, callsign: flightNum, flightNumber: flightNum,
            type: 'COMMERCIAL',
            airline: airline.name, airlineICAO: airline.icao, airlineCallsign: airline.callsign,
            aircraft: aircraft.name, aircraftType: aircraft.type,
            origin: { code: origin.code, name: origin.name, city: origin.city, country: origin.country, lat: origin.lat, lng: origin.lng },
            destination: { code: dest.code, name: dest.name, city: dest.city, country: dest.country, lat: dest.lat, lng: dest.lng },
            latitude: pos.lat, longitude: pos.lng,
            altitude: tech.altitude, speed: tech.speed,
            true_track: hdg, vertical_rate: tech.verticalRate,
            origin_country: airline.country,
            progress, phase: tech.phase,
            passengerCount: paxCount,
            firstClassCount: Math.round(paxCount * 0.05),
            businessCount: Math.round(paxCount * 0.12),
            economyCount: paxCount - Math.round(paxCount * 0.05) - Math.round(paxCount * 0.12),
            distance: Math.round(dist),
            estimatedArrival: new Date(startTime + durationMs).toISOString(),
            departureTime: new Date(startTime).toISOString(),
            technical: tech,
            weather: generateWeather(pos.lat, pos.lng),
        });
    }

    // Generate 15 military flights
    for (let i = 0; i < 15; i++) {
        const mil = pick(MILITARY_AIRCRAFT);
        const lat = rand(-60, 70);
        const lng = rand(-170, 170);
        const alt = mil.role.includes('UAV') ? randInt(15000, 60000) : randInt(5000, 50000);
        flights.push({
            id: `MIL${genICAO24()}`, icao24: `MIL${genICAO24()}`,
            callsign: `GHOST${randInt(1, 99)}`, flightNumber: `[CLASSIFIED]`,
            type: 'MILITARY',
            airline: pick(['USAF', 'RAF', 'IAF', 'PLAAF', 'RuAF', 'NATO']),
            aircraft: mil.name, aircraftType: mil.type, role: mil.role,
            origin: { code: '[REDACTED]', name: '[CLASSIFIED]', city: '[CLASSIFIED]', country: '[CLASSIFIED]' },
            destination: { code: '[REDACTED]', name: '[CLASSIFIED]', city: '[CLASSIFIED]', country: '[CLASSIFIED]' },
            latitude: lat, longitude: lng,
            altitude: alt, speed: randInt(300, mil.speed * 0.8),
            true_track: rand(0, 360), vertical_rate: randInt(-500, 500),
            origin_country: '[CLASSIFIED]',
            progress: rand(0, 1), phase: pick(['PATROL', 'INTERCEPT', 'REFUELING', 'RTB', 'CAP', 'RECON']),
            weapons: mil.weapons,
            passengerCount: mil.role.includes('UAV') ? 0 : randInt(1, 4),
            classified: true,
            technical: {
                phase: 'CLASSIFIED', altitude: alt, speed: randInt(300, mil.speed * 0.8),
                verticalRate: randInt(-500, 500), fuelRemaining: randInt(30, 90),
                radarCrossSection: mil.role.includes('Stealth') ? '0.001 m²' : `${rand(1, 15).toFixed(1)} m²`,
                electronicWarfare: pick(['ACTIVE', 'PASSIVE', 'STANDBY']),
                warnings: []
            }
        });
    }

    // Generate 20 cargo flights
    for (let i = 0; i < 20; i++) {
        const origin = pick(AIRPORTS);
        let dest = pick(AIRPORTS);
        while (dest.code === origin.code) dest = pick(AIRPORTS);
        const progress = rand(0.05, 0.95);
        const pos = interpolateGreatCircle(origin.lat, origin.lng, dest.lat, dest.lng, progress);
        flights.push({
            id: `CGO${genICAO24()}`, icao24: `CGO${genICAO24()}`,
            callsign: `${pick(['FDX', 'UPS', 'GTI', 'CLX', 'ABW'])}${randInt(100, 999)}`,
            flightNumber: `CARGO-${randInt(1000, 9999)}`,
            type: 'CARGO',
            airline: pick(['FedEx Express', 'UPS Airlines', 'Atlas Air', 'Cargolux', 'AirBridgeCargo']),
            aircraft: pick(['Boeing 747-400F', 'Boeing 777F', 'Boeing 767-300F', 'Airbus A330-200F']),
            aircraftType: pick(['B744', 'B77F', 'B763', 'A332']),
            origin: { code: origin.code, name: origin.name, city: origin.city, country: origin.country, lat: origin.lat, lng: origin.lng },
            destination: { code: dest.code, name: dest.name, city: dest.city, country: dest.country, lat: dest.lat, lng: dest.lng },
            latitude: pos.lat, longitude: pos.lng,
            altitude: randInt(28000, 42000), speed: randInt(750, 880),
            true_track: bearing(pos.lat, pos.lng, dest.lat, dest.lng), vertical_rate: randInt(-200, 200),
            origin_country: origin.country,
            progress, phase: progress < 0.2 ? 'CLIMBING' : progress > 0.85 ? 'DESCENDING' : 'CRUISING',
            passengerCount: randInt(2, 4), cargoWeight: `${randInt(20, 120)} tonnes`,
            classified: false,
            technical: generateTechnicalData(AIRCRAFT_TYPES[6], progress)
        });
    }

    // Generate 10 drones
    for (let i = 0; i < 10; i++) {
        flights.push({
            id: `UAV${genICAO24()}`, icao24: `UAV${genICAO24()}`,
            callsign: `DRONE-${randInt(1, 200)}`,
            flightNumber: `UAV-${randInt(1000, 9999)}`,
            type: 'DRONE',
            airline: pick(['DJI Survey', 'Wing Delivery', 'Amazon Prime Air', 'Zipline', 'Skydio Recon']),
            aircraft: pick(['DJI Matrice 300', 'Wing Hummingbird', 'MQ-9B SeaGuardian', 'Bayraktar TB2', 'Hermes 900']),
            aircraftType: 'UAV',
            origin: { code: 'N/A', name: 'Mobile Base', city: pick(['Austin', 'Helsinki', 'Shenzhen', 'Tel Aviv', 'Ankara']), country: 'Various' },
            destination: { code: 'N/A', name: 'Survey Area', city: 'Various', country: 'Various' },
            latitude: rand(-50, 60), longitude: rand(-160, 160),
            altitude: randInt(100, 25000), speed: randInt(30, 350),
            true_track: rand(0, 360), vertical_rate: randInt(-200, 200),
            origin_country: 'Various', progress: rand(0, 1),
            phase: pick(['SURVEY', 'DELIVERY', 'RECON', 'MAPPING', 'LOITER']),
            passengerCount: 0, classified: Math.random() > 0.5,
            technical: {
                phase: 'AUTONOMOUS', altitude: randInt(100, 25000), speed: randInt(30, 350),
                verticalRate: 0, fuelRemaining: randInt(20, 95),
                batteryLevel: `${randInt(15, 98)}%`,
                signalStrength: `${randInt(60, 100)}%`,
                dataLink: pick(['SATCOM', '4G LTE', '5G', 'Line-of-Sight']),
                warnings: Math.random() > 0.85 ? ['LOW BATTERY WARNING'] : []
            }
        });
    }

    GLOBAL_FLIGHTS = flights;
}

function generateAllFlights() {
    if (!GLOBAL_FLIGHTS) initializeFlights();
    
    const now = Date.now();
    // Update live positions
    GLOBAL_FLIGHTS = GLOBAL_FLIGHTS.map((flight) => {
        if (!flight.origin.lat || !flight.destination.lat) return flight;
        
        // Use the flight's internal seed to calculate progress
        const seed = parseInt(flight.icao24, 16) % 10000;
        const startTime = now - (seed / 10000) * ROUTE_DURATION_MS;
        const elapsed = (now - startTime);
        
        const dist = flight.distance || greatCircleDist(flight.origin.lat, flight.origin.lng, flight.destination.lat, flight.destination.lng);
        let speedAvg = flight.speed || 800; // rough cruise
        const durationMs = (dist / (speedAvg * 0.9)) * 3600000;
        
        const progress = Math.min(0.999, (elapsed % durationMs) / durationMs);
        const pos = interpolateGreatCircle(flight.origin.lat, flight.origin.lng, flight.destination.lat, flight.destination.lng, progress);
        const hdg = bearing(pos.lat, pos.lng, flight.destination.lat, flight.destination.lng);
        
        return {
            ...flight,
            latitude: pos.lat,
            longitude: pos.lng,
            true_track: hdg,
            progress: progress,
            // Keep technical/weather roughly the same, or update it if desired. 
            // In a simple static simulation, the plane moving is enough.
        };
    });

    return [...GLOBAL_FLIGHTS];
}

function getFlightDetail(icao24, password) {
    const flights = generateAllFlights();
    const flight = flights.find(f => f.id === icao24 || f.icao24 === icao24);
    if (!flight) return null;

    const result = { ...flight };

    // Route path
    if (flight.origin?.lat && flight.destination?.lat) {
        const routePoints = [];
        for (let i = 0; i <= 50; i++) {
            const frac = i / 50;
            routePoints.push(interpolateGreatCircle(flight.origin.lat, flight.origin.lng, flight.destination.lat, flight.destination.lng, frac));
        }
        result.routePath = routePoints;
    }

    // Password-protected passenger data
    if (password === 'WORLDVIEW2026') {
        const paxCount = flight.passengerCount || 0;
        result.passengers = generatePassengers(paxCount);
        result.classifiedAccess = true;
        result.crewMembers = [
            { role: 'Captain', name: `${pick(FIRST_NAMES)} ${pick(LAST_NAMES)}`, hours: randInt(5000, 25000), rating: pick(['ATP', 'CPL']) },
            { role: 'First Officer', name: `${pick(FIRST_NAMES)} ${pick(LAST_NAMES)}`, hours: randInt(2000, 15000), rating: 'ATP' },
            ...Array.from({ length: flight.type === 'COMMERCIAL' ? randInt(3, 10) : 0 }, () => ({
                role: 'Cabin Crew', name: `${pick(FIRST_NAMES)} ${pick(LAST_NAMES)}`, hours: randInt(1000, 10000), rating: 'CC'
            }))
        ];
    } else {
        result.classifiedAccess = false;
        result.passengerPreview = {
            total: flight.passengerCount,
            firstClass: flight.firstClassCount || 0,
            business: flight.businessCount || 0,
            economy: flight.economyCount || 0,
            message: 'Enter password WORLDVIEW2026 for full manifest'
        };
    }

    return result;
}

// =================== EXPORTS (used by server) ===================
export {
    AIRPORTS, AIRLINES, AIRCRAFT_TYPES, MILITARY_AIRCRAFT,
    generateAllFlights, getFlightDetail, generateWeather, generateEarthquakes,
    generatePassengers, interpolateGreatCircle
};
