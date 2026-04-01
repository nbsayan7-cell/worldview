import React, { useState, useEffect, useRef, useMemo } from 'react';
import useStore from '../store/useStore';
import { motion, AnimatePresence } from 'framer-motion';
import {
    X, Plane, MapPin, Gauge, Users, Shield, AlertTriangle, Thermometer,
    Wind, Settings, Briefcase, User, Info, Anchor, Ruler, Zap, Clock,
    Radio, Eye, Camera, Wifi, Battery, Cpu, HardDrive, ChevronRight,
    ChevronLeft, RotateCw, Maximize2, Volume2
} from 'lucide-react';
import InteractiveVRModel from './InteractiveVRModel';

// =================== PROTOTYPE DATA GENERATOR (No API) ===================
const FNAMES = ['James','Emma','Liam','Olivia','Noah','Ava','Mason','Sophia','Raj','Yuki','Ahmed','Maria','Wei','Priya','Carlos','Hans','Kenji','Fatima','Pierre','Anna','Aisha','Chen','Diego','Elena','Fiona'];
const LNAMES = ['Smith','Johnson','Patel','Kim','Tanaka','Mueller','Garcia','Singh','Chen','Dubois','Santos','Park','Ali','Khan','Costa','Berg','Lee','Nguyen','Martinez','Brown','Williams','Davis','Anderson','Taylor','Wilson'];
const NATIONALITIES = ['USA','UK','India','Germany','Japan','Brazil','France','China','UAE','Australia','Canada','South Korea','Singapore','Italy','Spain','Mexico','Thailand','Turkey','Egypt','South Africa'];
const MEALS = ['Standard','Vegetarian','Vegan','Halal','Kosher','Gluten-Free','Diabetic','Low-Sodium'];

function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
function randInt(a, b) { return Math.floor(Math.random() * (b - a + 1)) + a; }
function rand(a, b) { return Math.random() * (b - a) + a; }

// Seat layout configurations per aircraft type
const SEAT_CONFIGS = {
    'B738': { rows: 32, layout: 'ABC_DEF', firstRows: 2, bizRows: 4, totalSeats: 189 },
    'B77W': { rows: 42, layout: 'ABC_DEFG_HIJ', firstRows: 4, bizRows: 8, totalSeats: 396 },
    'A320': { rows: 30, layout: 'ABC_DEF', firstRows: 2, bizRows: 3, totalSeats: 180 },
    'A359': { rows: 40, layout: 'ABC_DEFG_HIJ', firstRows: 4, bizRows: 6, totalSeats: 325 },
    'B789': { rows: 36, layout: 'ABC_DEFG_HIJ', firstRows: 3, bizRows: 6, totalSeats: 296 },
    'A388': { rows: 50, layout: 'ABC_DEFG_HIJ', firstRows: 6, bizRows: 10, totalSeats: 555 },
    'default': { rows: 30, layout: 'ABC_DEF', firstRows: 2, bizRows: 4, totalSeats: 180 },
};

const AIRCRAFT_SPECS_DB = {
    'B738': { name: 'Boeing 737-800', manufacturer: 'Boeing', length: '39.5m', wingspan: '35.8m', height: '12.5m', maxSpeed: '842 km/h', cruise: '828 km/h', range: '5,765 km', ceiling: '41,000 ft', mtow: '79,016 kg', fuel: '26,020 L', engines: '2× CFM56-7B26', thrust: '121 kN each', firstFlight: '1997' },
    'B77W': { name: 'Boeing 777-300ER', manufacturer: 'Boeing', length: '73.9m', wingspan: '64.8m', height: '18.5m', maxSpeed: '950 km/h', cruise: '905 km/h', range: '13,650 km', ceiling: '43,100 ft', mtow: '351,534 kg', fuel: '181,283 L', engines: '2× GE90-115B', thrust: '512 kN each', firstFlight: '2003' },
    'A320': { name: 'Airbus A320', manufacturer: 'Airbus', length: '37.6m', wingspan: '36.0m', height: '11.8m', maxSpeed: '871 km/h', cruise: '828 km/h', range: '6,150 km', ceiling: '39,800 ft', mtow: '78,000 kg', fuel: '24,210 L', engines: '2× CFM56-5B4/3', thrust: '120 kN each', firstFlight: '1987' },
    'A359': { name: 'Airbus A350-900', manufacturer: 'Airbus', length: '66.8m', wingspan: '64.7m', height: '17.1m', maxSpeed: '945 km/h', cruise: '903 km/h', range: '15,000 km', ceiling: '43,100 ft', mtow: '280,000 kg', fuel: '141,000 L', engines: '2× RR Trent XWB-84', thrust: '374 kN each', firstFlight: '2013' },
    'B789': { name: 'Boeing 787-9', manufacturer: 'Boeing', length: '62.8m', wingspan: '60.1m', height: '17.0m', maxSpeed: '954 km/h', cruise: '903 km/h', range: '14,140 km', ceiling: '43,000 ft', mtow: '254,011 kg', fuel: '126,917 L', engines: '2× GEnx-1B74/75', thrust: '330 kN each', firstFlight: '2013' },
    'A388': { name: 'Airbus A380-800', manufacturer: 'Airbus', length: '72.7m', wingspan: '79.8m', height: '24.1m', maxSpeed: '945 km/h', cruise: '903 km/h', range: '15,200 km', ceiling: '43,000 ft', mtow: '575,000 kg', fuel: '320,000 L', engines: '4× RR Trent 970', thrust: '340 kN each', firstFlight: '2005' },
};

function generateSeats(aircraftType, paxCount) {
    const config = SEAT_CONFIGS[aircraftType] || SEAT_CONFIGS['default'];
    const cols = config.layout.replace(/_/g, '').split('');
    const seats = [];
    let paxAssigned = 0;
    for (let row = 1; row <= config.rows; row++) {
        const seatClass = row <= config.firstRows ? 'First' : row <= config.firstRows + config.bizRows ? 'Business' : 'Economy';
        for (const col of cols) {
            const occupied = paxAssigned < paxCount && Math.random() > 0.08;
            seats.push({
                id: `${row}${col}`,
                row, col, class: seatClass,
                occupied,
                passenger: occupied ? {
                    name: `${pick(FNAMES)} ${pick(LNAMES)}`,
                    age: randInt(4, 85),
                    nationality: pick(NATIONALITIES),
                    meal: pick(MEALS),
                    freqFlyer: Math.random() > 0.65,
                    specialReq: Math.random() > 0.88 ? pick(['Wheelchair','UMNR','Med O₂','Service Animal','Extra Legroom','Bassinet']) : null,
                    baggage: `${randInt(1,3)} bags`,
                    status: pick(['Boarded','Boarded','Boarded','Boarded','Checked In']),
                } : null,
                isExit: row === config.firstRows + 1 || row === Math.floor(config.rows * 0.6),
                isWindow: col === cols[0] || col === cols[cols.length - 1],
                isAisle: config.layout.includes('_') ? (
                    col === cols[config.layout.indexOf('_') - 1] || col === cols[config.layout.indexOf('_')]
                ) : false,
            });
            if (occupied) paxAssigned++;
        }
    }
    return { seats, config, cols };
}

// =================== ANIMATED CIRCULAR GAUGE ===================
const CircularGauge = ({ value, max, label, unit, color, size = 80, warning = false }) => {
    const pct = Math.min(value / max, 1);
    const r = (size - 10) / 2;
    const circ = 2 * Math.PI * r;
    const offset = circ * (1 - pct);
    return (
        <div className="im-gauge" style={{ width: size, height: size }}>
            <svg viewBox={`0 0 ${size} ${size}`} className="im-gauge-svg">
                <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="3" />
                <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={warning ? '#ff3c00' : color}
                    strokeWidth="3" strokeDasharray={circ} strokeDashoffset={offset}
                    strokeLinecap="round" transform={`rotate(-90 ${size/2} ${size/2})`}
                    style={{ transition: 'stroke-dashoffset 0.8s ease, stroke 0.3s' }} />
                <circle cx={size/2} cy={size/2} r={r + 2} fill="none" stroke={warning ? 'rgba(255,60,0,0.2)' : `${color}22`} strokeWidth="1" />
            </svg>
            <div className="im-gauge-text">
                <span className="im-gauge-val" style={{ color: warning ? '#ff3c00' : color }}>{typeof value === 'number' ? Math.round(value) : value}</span>
                <span className="im-gauge-unit">{unit}</span>
            </div>
            <div className="im-gauge-label">{label}</div>
        </div>
    );
};

// =================== LIVE DATA BAR ===================
const LiveBar = ({ label, value, max, color, suffix = '' }) => {
    const pct = Math.min((value / max) * 100, 100);
    return (
        <div className="im-live-bar">
            <div className="im-live-bar-header">
                <span className="im-live-bar-label">{label}</span>
                <span className="im-live-bar-value" style={{ color }}>{typeof value === 'number' ? value.toLocaleString() : value}{suffix}</span>
            </div>
            <div className="im-live-bar-track">
                <motion.div className="im-live-bar-fill" animate={{ width: `${pct}%` }} transition={{ duration: 0.8, ease: 'easeOut' }}
                    style={{ background: `linear-gradient(90deg, ${color}00, ${color})` }} />
            </div>
        </div>
    );
};

// =================== MAIN COMPONENT ===================
const AircraftFullView = () => {
    const { selectedAsset, clearSelectedAsset } = useStore();
    const [activeView, setActiveView] = useState('hud'); // hud, exterior, cabin, manifest
    const [liveData, setLiveData] = useState({});
    const [seatData, setSeatData] = useState(null);
    const [selectedSeat, setSelectedSeat] = useState(null);
    const [cabinMode, setCabinMode] = useState('exterior'); // exterior -> interior animation
    const [tick, setTick] = useState(0);
    const scrollRef = useRef(null);

    const fd = selectedAsset;

    // Generate seats once
    useEffect(() => {
        if (fd) {
            const type = fd.aircraftType || 'default';
            const pax = fd.passengerCount || 180;
            setSeatData(generateSeats(type, pax));
            setCabinMode('exterior');
            setSelectedSeat(null);
            setActiveView('hud');
        }
    }, [fd?.id]);

    // Live-updating simulation data (Iron Man style)
    useEffect(() => {
        if (!fd) return;
        const interval = setInterval(() => {
            setTick(t => t + 1);
            setLiveData({
                altitude: (fd.altitude || 35000) + randInt(-200, 200),
                speed: (fd.speed || 850) + randInt(-15, 15),
                heading: ((fd.true_track || 0) + rand(-0.5, 0.5) + 360) % 360,
                verticalRate: (fd.vertical_rate || 0) + randInt(-50, 50),
                fuelFlow: randInt(2200, 3800),
                fuelRemaining: Math.max(5, (fd.fuelRemaining || 65) - rand(0, 0.03)),
                fuelOnBoard: randInt(12000, 65000),
                eng1_n1: randInt(88, 96),
                eng1_egt: randInt(540, 660),
                eng1_oil: randInt(38, 58),
                eng1_vib: rand(0.1, 2.8),
                eng2_n1: randInt(87, 97),
                eng2_egt: randInt(535, 665),
                eng2_oil: randInt(36, 60),
                eng2_vib: rand(0.1, 2.9),
                hyd1: randInt(2850, 3150),
                hyd2: randInt(2800, 3200),
                cabinAlt: randInt(5500, 7500),
                cabinTemp: rand(21, 24),
                cabinPressure: rand(7.6, 8.1),
                oat: randInt(-55, -38),
                mainBus: rand(113, 117),
                battery: rand(24, 28),
                apuStatus: tick % 20 < 18 ? 'RUN' : 'STBY',
                satcom: 'ACTIVE',
                vhf1: `${rand(118, 136.9).toFixed(2)}`,
                squawk: `${randInt(1000, 7777)}`,
                gpsSats: randInt(8, 14),
                blackBoxStatus: 'RECORDING',
                blackBoxCapacity: `${randInt(60, 95)}%`,
                cam1: tick % 10 < 9 ? 'ONLINE' : 'BUFFERING',
                cam2: 'ONLINE',
                cam3: tick % 15 < 14 ? 'ONLINE' : 'OFFLINE',
                wifiPax: randInt(40, 180),
                wifiBandwidth: `${randInt(12, 85)} Mbps`,
                efrUnits: randInt(10, 16),
                oxygenPSI: randInt(1600, 1900),
            });
        }, 1200);
        return () => clearInterval(interval);
    }, [fd?.id, fd?.altitude, fd?.speed, fd?.true_track, fd?.vertical_rate, fd?.fuelRemaining]);

    if (!fd) return null;

    const typeColors = { COMMERCIAL: '#00f3ff', MILITARY: '#ff3c00', CARGO: '#ff9d00', DRONE: '#b066ff' };
    const tc = typeColors[fd.type] || '#00f3ff';
    const specs = AIRCRAFT_SPECS_DB[fd.aircraftType] || AIRCRAFT_SPECS_DB['A320'];
    const ld = liveData;

    const views = [
        { id: 'hud', label: 'SYSTEMS HUD', icon: <Gauge size={14} /> },
        { id: 'vr_model', label: '3D MODEL (VR)', icon: <Eye size={14} /> },
        { id: 'exterior', label: 'SCHEMATIC', icon: <Info size={14} /> },
        { id: 'cabin', label: 'CABIN MAP', icon: <Users size={14} /> },
        { id: 'manifest', label: 'MANIFEST', icon: <Briefcase size={14} /> },
    ];

    // Select Sketchfab model based on aircraft type using Verified Free IDs
    const getSketchfabId = () => {
        // Military
        if (fd.type === 'MILITARY' && fd.aircraftType?.includes('F')) return 'd84491f443384ee488593cc6f0f0839e'; // F-16 Falcon
        if (fd.type === 'MILITARY') return 'd1fb2607daa44dde8efcdcd870655262'; // B2 Spirit
        
        // Drone
        if (fd.type === 'DRONE') return '249d4eb05787469685e8b9e6b308a9bc'; // MQ-9 Reaper
        
        // Commercial / Cargo
        return '692f7cb4a6104bd18421b02265d20d0f'; // Default to Boeing 737-800
    };
    const sketchfabId = getSketchfabId();

    return (
        <AnimatePresence>
            <motion.div className="im-fullscreen"
                initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}>

                {/* Scanline overlay */}
                <div className="im-scanline" />
                <div className="im-grid-overlay" />

                {/* Top Bar */}
                <header className="im-header">
                    <div className="im-header-left">
                        <div className="im-type-badge" style={{ background: tc }}>{fd.type}</div>
                        <div className="im-header-callsign">
                            <span className="im-callsign" style={{ color: tc }}>{fd.callsign || fd.id}</span>
                            <span className="im-airline">{fd.airline || 'Unknown'} • {fd.aircraft || specs.name}</span>
                        </div>
                    </div>
                    <div className="im-header-right">
                        <div className="im-live-dot" />
                        <span className="im-live-text">LIVE</span>
                        <button className="im-close-btn" onClick={clearSelectedAsset}><X size={18} /></button>
                    </div>
                </header>

                {/* Route Strip */}
                <div className="im-route-strip">
                    <div className="im-route-ap">
                        <span className="im-ap-code" style={{ color: '#39ff14' }}>{fd.origin?.code || '???'}</span>
                        <span className="im-ap-city">{fd.origin?.city || '—'}</span>
                    </div>
                    <div className="im-route-progress-bar">
                        <div className="im-route-progress-fill" style={{ width: `${(fd.progress || 0) * 100}%`, background: tc }} />
                        <Plane size={12} className="im-route-plane-icon" style={{ left: `${(fd.progress || 0) * 100}%`, color: tc }} />
                    </div>
                    <div className="im-route-ap">
                        <span className="im-ap-code" style={{ color: '#ff3c00' }}>{fd.destination?.code || '???'}</span>
                        <span className="im-ap-city">{fd.destination?.city || '—'}</span>
                    </div>
                    <div className="im-route-phase" style={{ color: tc }}>{fd.phase || '—'}</div>
                </div>

                {/* View Navigation */}
                <nav className="im-view-nav">
                    {views.map(v => (
                        <button key={v.id} className={`im-view-btn ${activeView === v.id ? 'active' : ''}`}
                            style={activeView === v.id ? { borderColor: tc, color: tc } : {}}
                            onClick={() => setActiveView(v.id)}>
                            {v.icon} <span>{v.label}</span>
                        </button>
                    ))}
                </nav>

                {/* Content Area */}
                <div className="im-content" ref={scrollRef}>
                    <AnimatePresence mode="wait">
                        <motion.div key={activeView} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.25 }}>

                            {/* ============== SYSTEMS HUD (Iron Man Style) ============== */}
                            {activeView === 'hud' && (
                                <div className="im-hud-view">
                                    {/* Primary Gauges */}
                                    <div className="im-gauges-row">
                                        <CircularGauge value={ld.altitude || fd.altitude || 0} max={45000} label="ALT" unit="ft" color={tc} size={85} />
                                        <CircularGauge value={ld.speed || fd.speed || 0} max={1000} label="IAS" unit="kph" color="#39ff14" size={85} />
                                        <CircularGauge value={Math.round(ld.heading || fd.true_track || 0)} max={360} label="HDG" unit="°" color="#ff9d00" size={85} />
                                        <CircularGauge value={ld.fuelRemaining || fd.fuelRemaining || 0} max={100} label="FUEL" unit="%" color={ld.fuelRemaining < 20 ? '#ff3c00' : '#00f3ff'} size={85} warning={ld.fuelRemaining < 20} />
                                    </div>

                                    {/* Engine Status */}
                                    <div className="im-section-hdr"><Settings size={12} /> <span>POWERPLANT STATUS</span></div>
                                    <div className="im-engines-grid">
                                        <div className="im-engine-card">
                                            <div className="im-eng-title" style={{ color: tc }}>ENG-1</div>
                                            <div className="im-eng-status-dot" style={{ background: '#39ff14' }} />
                                            <LiveBar label="N1" value={ld.eng1_n1 || 92} max={100} color={tc} suffix="%" />
                                            <LiveBar label="EGT" value={ld.eng1_egt || 580} max={800} color="#ff9d00" suffix="°C" />
                                            <div className="im-eng-mini-row">
                                                <span>OIL: {ld.eng1_oil || 45} PSI</span>
                                                <span>VIB: {(ld.eng1_vib || 1.2).toFixed(1)}</span>
                                            </div>
                                        </div>
                                        <div className="im-engine-card">
                                            <div className="im-eng-title" style={{ color: tc }}>ENG-2</div>
                                            <div className="im-eng-status-dot" style={{ background: '#39ff14' }} />
                                            <LiveBar label="N1" value={ld.eng2_n1 || 93} max={100} color={tc} suffix="%" />
                                            <LiveBar label="EGT" value={ld.eng2_egt || 575} max={800} color="#ff9d00" suffix="°C" />
                                            <div className="im-eng-mini-row">
                                                <span>OIL: {ld.eng2_oil || 47} PSI</span>
                                                <span>VIB: {(ld.eng2_vib || 1.1).toFixed(1)}</span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Fuel System */}
                                    <div className="im-section-hdr"><Zap size={12} /> <span>FUEL SYSTEM</span></div>
                                    <div className="im-fuel-panel">
                                        <LiveBar label="FUEL FLOW" value={ld.fuelFlow || 2800} max={5000} color={tc} suffix=" kg/h" />
                                        <LiveBar label="ON BOARD" value={ld.fuelOnBoard || 35000} max={80000} color="#39ff14" suffix=" kg" />
                                        <LiveBar label="REMAINING" value={ld.fuelRemaining || 65} max={100} color={ld.fuelRemaining < 20 ? '#ff3c00' : tc} suffix="%" />
                                    </div>

                                    {/* Systems Grid */}
                                    <div className="im-section-hdr"><Cpu size={12} /> <span>AVIONICS & SYSTEMS</span></div>
                                    <div className="im-sys-grid">
                                        <div className="im-sys-card">
                                            <div className="im-sys-icon"><Battery size={14} /></div>
                                            <div className="im-sys-info"><span className="im-sys-title">ELECTRICAL</span>
                                                <span>BUS: {(ld.mainBus || 115).toFixed(1)}V</span>
                                                <span>BAT: {(ld.battery || 26).toFixed(1)}V</span>
                                                <span>APU: <em style={{ color: ld.apuStatus === 'RUN' ? '#39ff14' : '#ff9d00' }}>{ld.apuStatus || 'RUN'}</em></span>
                                            </div>
                                        </div>
                                        <div className="im-sys-card">
                                            <div className="im-sys-icon"><Thermometer size={14} /></div>
                                            <div className="im-sys-info"><span className="im-sys-title">ENVIRONMENT</span>
                                                <span>CAB ALT: {ld.cabinAlt || 6200} ft</span>
                                                <span>CAB TEMP: {(ld.cabinTemp || 22).toFixed(1)}°C</span>
                                                <span>OAT: {ld.oat || -48}°C</span>
                                            </div>
                                        </div>
                                        <div className="im-sys-card">
                                            <div className="im-sys-icon"><Radio size={14} /></div>
                                            <div className="im-sys-info"><span className="im-sys-title">COMMS</span>
                                                <span>VHF: {ld.vhf1 || '124.85'} MHz</span>
                                                <span>SQK: {ld.squawk || '4523'}</span>
                                                <span>SAT: <em style={{ color: '#39ff14' }}>{ld.satcom || 'ACTIVE'}</em></span>
                                            </div>
                                        </div>
                                        <div className="im-sys-card">
                                            <div className="im-sys-icon"><HardDrive size={14} /></div>
                                            <div className="im-sys-info"><span className="im-sys-title">BLACK BOX</span>
                                                <span>FDR: <em style={{ color: '#39ff14' }}>{ld.blackBoxStatus || 'RECORDING'}</em></span>
                                                <span>CVR: <em style={{ color: '#39ff14' }}>RECORDING</em></span>
                                                <span>CAP: {ld.blackBoxCapacity || '82%'}</span>
                                            </div>
                                        </div>
                                        <div className="im-sys-card">
                                            <div className="im-sys-icon"><Camera size={14} /></div>
                                            <div className="im-sys-info"><span className="im-sys-title">CAMERAS</span>
                                                <span>FWD: <em style={{ color: ld.cam1 === 'ONLINE' ? '#39ff14' : '#ff9d00' }}>{ld.cam1 || 'ONLINE'}</em></span>
                                                <span>AFT: <em style={{ color: '#39ff14' }}>{ld.cam2 || 'ONLINE'}</em></span>
                                                <span>BELLY: <em style={{ color: ld.cam3 === 'ONLINE' ? '#39ff14' : '#ff3c00' }}>{ld.cam3 || 'ONLINE'}</em></span>
                                            </div>
                                        </div>
                                        <div className="im-sys-card">
                                            <div className="im-sys-icon"><Wifi size={14} /></div>
                                            <div className="im-sys-info"><span className="im-sys-title">CONNECTIVITY</span>
                                                <span>PAX WIFI: {ld.wifiPax || 95} users</span>
                                                <span>BW: {ld.wifiBandwidth || '45 Mbps'}</span>
                                                <span>GPS: {ld.gpsSats || 11} sats</span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Hydraulics */}
                                    <div className="im-section-hdr"><Gauge size={12} /> <span>HYDRAULICS & SAFETY</span></div>
                                    <div className="im-hyd-row">
                                        <LiveBar label="HYD SYS-1" value={ld.hyd1 || 3000} max={3500} color="#39ff14" suffix=" PSI" />
                                        <LiveBar label="HYD SYS-2" value={ld.hyd2 || 3050} max={3500} color="#39ff14" suffix=" PSI" />
                                    </div>
                                    <div className="im-safety-row">
                                        <div className="im-safety-item">
                                            <Shield size={12} style={{ color: '#39ff14' }} />
                                            <span>O₂: {ld.oxygenPSI || 1750} PSI</span>
                                        </div>
                                        <div className="im-safety-item">
                                            <AlertTriangle size={12} style={{ color: '#39ff14' }} />
                                            <span>EFR: {ld.efrUnits || 12} units</span>
                                        </div>
                                        <div className="im-safety-item">
                                            <Volume2 size={12} style={{ color: '#39ff14' }} />
                                            <span>PA: ARMED</span>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* ============== VR 3D INTERACTIVE MODEL ============== */}
                            {activeView === 'vr_model' && (
                                <div className="im-vr-view">
                                    <div className="im-section-hdr" style={{ marginTop: 0 }}>
                                        <Eye size={12} /> <span>INTERACTIVE 3D MODEL (VR CAPABLE)</span>
                                    </div>
                                    <InteractiveVRModel sketchfabId={sketchfabId} tc={tc} ld={ld} />
                                    <div className="im-vr-instructions">
                                        <p style={{ color: tc }}><strong>PRO TIP:</strong> Use the <strong>Model Inspector (I)</strong> in the viewer (bottom right) to strip away materials, view the wireframe geometry, and explode layers for educational study!</p>
                                    </div>
                                    
                                    {/* Educational Parts List (Simulated) */}
                                    <div className="im-section-hdr"><Settings size={12} /> <span>STUDY COMPONENTS</span></div>
                                    <div className="im-study-grid">
                                        <div className="im-study-card">
                                            <span style={{ color: tc, fontWeight: 'bold' }}>AERODYNAMICS</span>
                                            <span style={{ fontSize: '0.45rem', color: 'var(--text-dim)' }}>Inspect the swept wings, winglets, and control surfaces (ailerons/flaps) that generate lift and control roll.</span>
                                        </div>
                                        <div className="im-study-card">
                                            <span style={{ color: tc, fontWeight: 'bold' }}>POWERPLANT</span>
                                            <span style={{ fontSize: '0.45rem', color: 'var(--text-dim)' }}>Focus on the high-bypass turbofan nacelles. In wireframe mode, examine the intake fan blade geometry.</span>
                                        </div>
                                        <div className="im-study-card">
                                            <span style={{ color: tc, fontWeight: 'bold' }}>FUSELAGE</span>
                                            <span style={{ fontSize: '0.45rem', color: 'var(--text-dim)' }}>Study the semi-monocoque tubular structure designed to handle 8.6 PSI of pressurization at cruise altitude.</span>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* ============== 3D AIRCRAFT EXTERIOR ============== */}
                            {activeView === 'exterior' && (
                                <div className="im-exterior-view">
                                    <div className="im-aircraft-3d-container">
                                        {/* Aircraft SVG Top View */}
                                        <div className="im-aircraft-svg-wrap">
                                            <svg viewBox="0 0 500 200" className="im-aircraft-svg">
                                                {/* Fuselage */}
                                                <ellipse cx="250" cy="100" rx="220" ry="22" fill="rgba(6,237,249,0.05)" stroke={tc} strokeWidth="1.5" />
                                                {/* Nose */}
                                                <path d="M30 100 Q30 85 70 90 Q30 110 30 100" fill="rgba(6,237,249,0.08)" stroke={tc} strokeWidth="1" />
                                                {/* Cockpit windows */}
                                                <rect x="50" y="95" width="8" height="4" rx="1" fill={tc} opacity="0.8" />
                                                <rect x="50" y="101" width="8" height="4" rx="1" fill={tc} opacity="0.8" />
                                                {/* Wings */}
                                                <path d="M180 100 L140 20 L160 15 L220 78" fill="rgba(6,237,249,0.06)" stroke={tc} strokeWidth="1" />
                                                <path d="M180 100 L140 180 L160 185 L220 122" fill="rgba(6,237,249,0.06)" stroke={tc} strokeWidth="1" />
                                                {/* Engines */}
                                                <ellipse cx="165" cy="55" rx="18" ry="7" fill="rgba(255,157,0,0.15)" stroke="#ff9d00" strokeWidth="1" />
                                                <ellipse cx="165" cy="145" rx="18" ry="7" fill="rgba(255,157,0,0.15)" stroke="#ff9d00" strokeWidth="1" />
                                                {/* Engine glow */}
                                                <circle cx="148" cy="55" r="4" fill="#ff9d00" opacity="0.6">
                                                    <animate attributeName="opacity" values="0.3;0.8;0.3" dur="1.5s" repeatCount="indefinite" />
                                                </circle>
                                                <circle cx="148" cy="145" r="4" fill="#ff9d00" opacity="0.6">
                                                    <animate attributeName="opacity" values="0.4;0.9;0.4" dur="1.3s" repeatCount="indefinite" />
                                                </circle>
                                                {/* Tail */}
                                                <path d="M460 100 L480 60 L490 62 L472 100" fill="rgba(6,237,249,0.06)" stroke={tc} strokeWidth="1" />
                                                <path d="M460 100 L480 140 L490 138 L472 100" fill="rgba(6,237,249,0.06)" stroke={tc} strokeWidth="1" />
                                                {/* Vertical stabilizer */}
                                                <path d="M460 100 L475 70 L485 72 L470 100" fill="rgba(6,237,249,0.08)" stroke={tc} strokeWidth="1.2" />
                                                {/* Windows (dots along fuselage) */}
                                                {Array.from({length: 35}, (_, i) => (
                                                    <circle key={i} cx={80 + i * 10} cy={86} r="1.2" fill={tc} opacity="0.5" />
                                                ))}
                                                {Array.from({length: 35}, (_, i) => (
                                                    <circle key={`b${i}`} cx={80 + i * 10} cy={114} r="1.2" fill={tc} opacity="0.5" />
                                                ))}
                                                {/* Scan line */}
                                                <line x1="0" y1="100" x2="500" y2="100" stroke={tc} strokeWidth="0.3" opacity="0.3" strokeDasharray="8 4">
                                                    <animate attributeName="y1" values="60;140;60" dur="4s" repeatCount="indefinite" />
                                                    <animate attributeName="y2" values="60;140;60" dur="4s" repeatCount="indefinite" />
                                                </line>
                                            </svg>
                                            {/* Floating Labels */}
                                            <div className="im-ac-label" style={{ top: '8%', left: '32%', color: '#ff9d00' }}>ENGINE 1</div>
                                            <div className="im-ac-label" style={{ bottom: '8%', left: '32%', color: '#ff9d00' }}>ENGINE 2</div>
                                            <div className="im-ac-label" style={{ top: '45%', left: '5%', color: tc }}>NOSE</div>
                                            <div className="im-ac-label" style={{ top: '45%', right: '2%', color: tc }}>TAIL</div>
                                        </div>
                                    </div>

                                    {/* Aircraft Specs */}
                                    <div className="im-section-hdr"><Info size={12} /> <span>{specs.name} — SPECIFICATIONS</span></div>
                                    <div className="im-specs-grid">
                                        <div className="im-spec"><span>MANUFACTURER</span><span style={{ color: tc }}>{specs.manufacturer}</span></div>
                                        <div className="im-spec"><span>LENGTH</span><span>{specs.length}</span></div>
                                        <div className="im-spec"><span>WINGSPAN</span><span>{specs.wingspan}</span></div>
                                        <div className="im-spec"><span>HEIGHT</span><span>{specs.height}</span></div>
                                        <div className="im-spec"><span>MAX SPEED</span><span>{specs.maxSpeed}</span></div>
                                        <div className="im-spec"><span>CRUISE</span><span>{specs.cruise}</span></div>
                                        <div className="im-spec"><span>RANGE</span><span>{specs.range}</span></div>
                                        <div className="im-spec"><span>CEILING</span><span>{specs.ceiling}</span></div>
                                        <div className="im-spec"><span>MTOW</span><span>{specs.mtow}</span></div>
                                        <div className="im-spec"><span>MAX FUEL</span><span>{specs.fuel}</span></div>
                                        <div className="im-spec"><span>ENGINES</span><span>{specs.engines}</span></div>
                                        <div className="im-spec"><span>THRUST</span><span>{specs.thrust}</span></div>
                                        <div className="im-spec"><span>FIRST FLIGHT</span><span>{specs.firstFlight}</span></div>
                                    </div>

                                    <button className="im-enter-cabin-btn" style={{ borderColor: tc, color: tc }}
                                        onClick={() => { setActiveView('cabin'); setCabinMode('interior'); }}>
                                        <ChevronRight size={14} /> ENTER CABIN VIEW
                                    </button>
                                </div>
                            )}

                            {/* ============== CABIN INTERIOR MAP ============== */}
                            {activeView === 'cabin' && seatData && (
                                <div className="im-cabin-view">
                                    <AnimatePresence mode="wait">
                                        {cabinMode === 'exterior' ? (
                                            <motion.div key="ext" className="im-cabin-enter"
                                                initial={{ opacity: 1, scale: 1 }}
                                                exit={{ opacity: 0, scale: 3, filter: 'blur(10px)' }}
                                                transition={{ duration: 0.8 }}>
                                                <div className="im-cabin-enter-content">
                                                    <Plane size={48} style={{ color: tc }} />
                                                    <div className="im-cabin-enter-title">ENTER AIRCRAFT</div>
                                                    <div className="im-cabin-enter-sub">{specs.name} — {fd.passengerCount || 0} passengers</div>
                                                    <button className="im-enter-cabin-btn" style={{ borderColor: tc, color: tc }}
                                                        onClick={() => setCabinMode('interior')}>
                                                        <Eye size={14} /> VIEW CABIN INTERIOR
                                                    </button>
                                                </div>
                                            </motion.div>
                                        ) : (
                                            <motion.div key="int" initial={{ opacity: 0, scale: 0.5, filter: 'blur(20px)' }}
                                                animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                                                transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}>

                                                {/* Seat Map Legend */}
                                                <div className="im-seat-legend">
                                                    <div className="im-legend-item"><div className="im-legend-dot" style={{ background: '#ffd700' }} /><span>First</span></div>
                                                    <div className="im-legend-item"><div className="im-legend-dot" style={{ background: '#00f3ff' }} /><span>Business</span></div>
                                                    <div className="im-legend-item"><div className="im-legend-dot" style={{ background: '#6b7280' }} /><span>Economy</span></div>
                                                    <div className="im-legend-item"><div className="im-legend-dot" style={{ background: 'transparent', border: '1px solid #555' }} /><span>Empty</span></div>
                                                </div>

                                                {/* Aircraft Outline containing seats */}
                                                <div className="im-cabin-map-container">
                                                    {/* Nose */}
                                                    <div className="im-cabin-nose" style={{ borderColor: tc }} />

                                                    {/* Seat rows */}
                                                    <div className="im-seat-grid">
                                                        {Array.from({ length: seatData.config.rows }, (_, rowIdx) => {
                                                            const rowNum = rowIdx + 1;
                                                            const rowSeats = seatData.seats.filter(s => s.row === rowNum);
                                                            const isExit = rowSeats[0]?.isExit;
                                                            const seatClass = rowSeats[0]?.class;
                                                            return (
                                                                <div key={rowNum} className={`im-seat-row ${isExit ? 'exit-row' : ''}`}>
                                                                    {isExit && <div className="im-exit-mark">EXIT</div>}
                                                                    <span className="im-row-num">{rowNum}</span>
                                                                    <div className="im-seats-in-row">
                                                                        {rowSeats.map((seat, si) => {
                                                                            const colGroup = seatData.config.layout.split('_');
                                                                            let addGap = false;
                                                                            let colCount = 0;
                                                                            for (const group of colGroup) {
                                                                                colCount += group.length;
                                                                                if (si === colCount - 1 && si < rowSeats.length - 1) {
                                                                                    addGap = true;
                                                                                    break;
                                                                                }
                                                                            }
                                                                            const seatColor = !seat.occupied ? 'transparent' :
                                                                                seat.class === 'First' ? '#ffd700' :
                                                                                seat.class === 'Business' ? '#00f3ff' : '#4a5568';
                                                                            const isSelected2 = selectedSeat?.id === seat.id;
                                                                            return (
                                                                                <React.Fragment key={seat.id}>
                                                                                    <div
                                                                                        className={`im-seat ${seat.occupied ? 'occupied' : 'empty'} ${isSelected2 ? 'selected' : ''} ${seat.class.toLowerCase()}`}
                                                                                        style={{
                                                                                            background: seat.occupied ? `${seatColor}22` : 'rgba(255,255,255,0.02)',
                                                                                            borderColor: isSelected2 ? tc : seat.occupied ? `${seatColor}66` : 'rgba(255,255,255,0.06)',
                                                                                            boxShadow: isSelected2 ? `0 0 8px ${tc}` : 'none',
                                                                                        }}
                                                                                        onClick={() => seat.occupied && setSelectedSeat(seat)}
                                                                                        title={seat.occupied ? `${seat.passenger.name} — ${seat.id}` : `Empty — ${seat.id}`}
                                                                                    >
                                                                                        <span className="im-seat-id">{seat.col}</span>
                                                                                    </div>
                                                                                    {addGap && <div className="im-aisle-gap" />}
                                                                                </React.Fragment>
                                                                            );
                                                                        })}
                                                                    </div>
                                                                </div>
                                                            );
                                                        })}
                                                    </div>

                                                    {/* Tail */}
                                                    <div className="im-cabin-tail" style={{ borderColor: tc }} />
                                                </div>

                                                {/* Selected Seat Detail */}
                                                <AnimatePresence>
                                                    {selectedSeat && selectedSeat.passenger && (
                                                        <motion.div className="im-seat-detail-card"
                                                            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                                                            exit={{ opacity: 0, y: 20 }} style={{ borderColor: `${tc}55` }}>
                                                            <div className="im-sd-header">
                                                                <div className="im-sd-seat-badge" style={{ background: `${tc}22`, color: tc }}>{selectedSeat.id}</div>
                                                                <div className="im-sd-name">{selectedSeat.passenger.name}</div>
                                                                <button className="im-sd-close" onClick={() => setSelectedSeat(null)}><X size={12} /></button>
                                                            </div>
                                                            <div className="im-sd-grid">
                                                                <div className="im-sd-item"><span>CLASS</span><span style={{ color: selectedSeat.class === 'First' ? '#ffd700' : selectedSeat.class === 'Business' ? '#00f3ff' : '#fff' }}>{selectedSeat.class}</span></div>
                                                                <div className="im-sd-item"><span>AGE</span><span>{selectedSeat.passenger.age}</span></div>
                                                                <div className="im-sd-item"><span>NATIONALITY</span><span>{selectedSeat.passenger.nationality}</span></div>
                                                                <div className="im-sd-item"><span>MEAL</span><span>{selectedSeat.passenger.meal}</span></div>
                                                                <div className="im-sd-item"><span>BAGGAGE</span><span>{selectedSeat.passenger.baggage}</span></div>
                                                                <div className="im-sd-item"><span>STATUS</span><span style={{ color: '#39ff14' }}>{selectedSeat.passenger.status}</span></div>
                                                                {selectedSeat.passenger.freqFlyer && <div className="im-sd-item"><span>FF</span><span style={{ color: '#ffd700' }}>★ MEMBER</span></div>}
                                                                {selectedSeat.passenger.specialReq && <div className="im-sd-item"><span>SPECIAL</span><span style={{ color: '#ff9d00' }}>{selectedSeat.passenger.specialReq}</span></div>}
                                                            </div>
                                                        </motion.div>
                                                    )}
                                                </AnimatePresence>

                                                <button className="im-back-exterior-btn" onClick={() => setCabinMode('exterior')}>
                                                    <ChevronLeft size={14} /> BACK TO EXTERIOR
                                                </button>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            )}

                            {/* ============== MANIFEST ============== */}
                            {activeView === 'manifest' && seatData && (
                                <div className="im-manifest-view">
                                    <div className="im-manifest-summary">
                                        <div className="im-ms-card" style={{ borderColor: '#ffd70044' }}>
                                            <span className="im-ms-num" style={{ color: '#ffd700' }}>{seatData.seats.filter(s => s.occupied && s.class === 'First').length}</span>
                                            <span className="im-ms-label">FIRST</span>
                                        </div>
                                        <div className="im-ms-card" style={{ borderColor: '#00f3ff44' }}>
                                            <span className="im-ms-num" style={{ color: '#00f3ff' }}>{seatData.seats.filter(s => s.occupied && s.class === 'Business').length}</span>
                                            <span className="im-ms-label">BUSINESS</span>
                                        </div>
                                        <div className="im-ms-card" style={{ borderColor: '#ffffff22' }}>
                                            <span className="im-ms-num">{seatData.seats.filter(s => s.occupied && s.class === 'Economy').length}</span>
                                            <span className="im-ms-label">ECONOMY</span>
                                        </div>
                                        <div className="im-ms-card" style={{ borderColor: `${tc}44` }}>
                                            <span className="im-ms-num" style={{ color: tc }}>{seatData.seats.filter(s => s.occupied).length}</span>
                                            <span className="im-ms-label">TOTAL</span>
                                        </div>
                                    </div>

                                    <div className="im-section-hdr"><Users size={12} /> <span>PASSENGER MANIFEST</span></div>
                                    <div className="im-manifest-list">
                                        {seatData.seats.filter(s => s.occupied).map(seat => (
                                            <div key={seat.id} className="im-manifest-row" onClick={() => { setActiveView('cabin'); setCabinMode('interior'); setSelectedSeat(seat); }}>
                                                <span className="im-mr-seat" style={{
                                                    color: seat.class === 'First' ? '#ffd700' : seat.class === 'Business' ? '#00f3ff' : 'var(--text-dim)',
                                                    background: seat.class === 'First' ? '#ffd70015' : seat.class === 'Business' ? '#00f3ff12' : 'rgba(255,255,255,0.03)',
                                                }}>{seat.id}</span>
                                                <div className="im-mr-info">
                                                    <span className="im-mr-name">{seat.passenger.name}</span>
                                                    <span className="im-mr-sub">{seat.passenger.nationality} • {seat.passenger.age}y • {seat.passenger.meal}
                                                        {seat.passenger.freqFlyer && <em className="im-ff-tag">★ FF</em>}
                                                        {seat.passenger.specialReq && <em className="im-special-tag">{seat.passenger.specialReq}</em>}
                                                    </span>
                                                </div>
                                                <span className="im-mr-status" style={{ color: '#39ff14' }}>{seat.passenger.status}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </motion.div>
                    </AnimatePresence>
                </div>
            </motion.div>
        </AnimatePresence>
    );
};

export default AircraftFullView;
