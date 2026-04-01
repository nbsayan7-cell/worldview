import React, { useState, useEffect } from 'react';
import useStore from '../store/useStore';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Radar, Activity, Globe, Monitor, Moon, Phone, Map, Eye, Shield, 
  Waves, Satellite, Zap, Camera, Thermometer, Sliders, BarChart3, Crosshair,
  Layers, Lock, Radio, ShieldAlert, ShieldCheck,
  Scan, Target, X, RefreshCw
} from 'lucide-react';

const HUD = () => {
    const store = useStore() || {};
    const { 
        planes = [], satellites = [], earthquakes = [],
        activeLayers = {}, activeTab = 'WORLD',
        setActiveTab = () => {}, selectedAsset = null,
        setSelectedAsset = () => {}, clearSelectedAsset = () => {},
        visualMode = 'NORMAL', qualityMode = 'NORMAL',
        setQualityMode = () => {}, toggleLayer = () => {},
        isoValue = 50, brightnessValue = 70,
        setIsoValue = () => {}, setBrightnessValue = () => {},
        signalScanActive = false, signalStrength = 0,
        detectedSignals = [], startSignalScan = () => {},
        stopSignalScan = () => {}, nightVision = false,
        thermalView = false, enhancedContrast = false,
        toggleNightVision = () => {}, toggleThermalView = () => {},
        toggleEnhancedContrast = () => {}, encryptionStatus = 'AES-256',
        toggleEncryption = () => {}, intrusionAlerts = [],
        events = [], intelMeshStatus = null,
        fetchIntelMesh = () => {}, fetchEarthquakes = () => {}
    } = store;

    const [showAssetDetail, setShowAssetDetail] = useState(false);
    const [liveTime, setLiveTime] = useState(new Date());
    const [weatherData, setWeatherData] = useState(null);
    const [securityData, setSecurityData] = useState(null);
    const [leftSheetOpen, setLeftSheetOpen] = useState(false);
    const [rightSheetOpen, setRightSheetOpen] = useState(false);

    useEffect(() => {
        const timer = setInterval(() => setLiveTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    useEffect(() => {
        fetchIntelMesh();
        fetchEarthquakes();
        fetch('/api/weather').then(r => r.json()).then(d => setWeatherData(d)).catch(() => {});
        fetch('/api/security').then(r => r.json()).then(d => setSecurityData(d)).catch(() => {});
        const interval = setInterval(() => {
            fetchIntelMesh();
            fetch('/api/weather').then(r => r.json()).then(d => setWeatherData(d)).catch(() => {});
        }, 15000);
        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        if (selectedAsset) setShowAssetDetail(true);
    }, [selectedAsset]);

    // Close sheets when switching tabs
    useEffect(() => {
        setRightSheetOpen(false);
    }, [activeTab]);

    const closeAllSheets = () => {
        setLeftSheetOpen(false);
        setRightSheetOpen(false);
    };

    const dataLayers = [
        { id: 'flights', icon: <Radar size={14} />, label: 'Flights', count: planes?.length || 0, active: activeLayers?.flights },
        { id: 'earthquakes', icon: <Zap size={14} />, label: 'Quakes', count: earthquakes?.length || 124, active: activeLayers?.earthquakes },
        { id: 'satellites', icon: <Satellite size={14} />, label: 'Sats', count: satellites?.length || 0, active: activeLayers?.satellites },
        { id: 'clouds', icon: <Waves size={14} />, label: 'Clouds', count: 'HD', active: activeLayers?.clouds },
        { id: 'weather', icon: <Waves size={14} />, label: 'Radar', count: weatherData?.stormCells || '—', active: activeLayers?.weather },
        { id: 'cams', icon: <Camera size={14} />, label: 'CCTV', count: 76, active: activeLayers?.cams }
    ];

    const bottomNavItems = [
        { id: 'WORLD', icon: <Globe size={18} />, label: 'World' },
        { id: 'CRT', icon: <Monitor size={18} />, label: 'CRT' },
        { id: 'NIGHT', icon: <Moon size={18} />, label: 'Night' },
        { id: 'SIGNAL', icon: <Phone size={18} />, label: 'Signal' },
        { id: 'TAC', icon: <Map size={18} />, label: 'Tac' },
        { id: 'EYE', icon: <Eye size={18} />, label: 'Eye' },
        { id: 'SHIELD', icon: <Shield size={18} />, label: 'Sec' }
    ];

    const renderModePanel = () => {
        switch (activeTab) {
            case 'SIGNAL':
                return (
                    <section className="mode-panel-content">
                        <div className="panel-header-replica"><Radio size={14} /> <span>SIGNAL INTELLIGENCE</span></div>
                        <div className="mode-panel-body">
                            <motion.button whileHover={{ scale: 1.02, backgroundColor: 'rgba(6, 237, 249, 0.1)' }} whileTap={{ scale: 0.98 }}
                                className={`action-btn ${signalScanActive ? 'active danger' : ''}`}
                                onClick={() => signalScanActive ? stopSignalScan() : startSignalScan()}>
                                <Scan size={14} />
                                {signalScanActive ? 'STOP SCAN' : 'INITIATE SCAN'}
                            </motion.button>
                            <div className="signal-meter">
                                <label>SIGNAL STRENGTH</label>
                                <div className="meter-bar">
                                    <motion.div className="meter-fill"
                                        animate={{ width: `${signalStrength}%` }}
                                        style={{ background: signalStrength > 70 ? '#ff3c00' : signalStrength > 40 ? '#ff9d00' : '#00f3ff' }} />
                                </div>
                                <span className="meter-value">{signalStrength}%</span>
                            </div>
                            <div className="signal-log">
                                <label>INTERCEPTED SIGNALS</label>
                                <AnimatePresence>
                                    {detectedSignals.slice(0, 5).map(sig => (
                                        <motion.div key={sig.id} initial={{ opacity: 0, x: -10 }}
                                            animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }}
                                            className="signal-entry">
                                            <span className="sig-type">{sig.type}</span>
                                            <span className="sig-freq">{sig.frequency} MHz</span>
                                            <span className="sig-str">{sig.strength}%</span>
                                        </motion.div>
                                    ))}
                                </AnimatePresence>
                            </div>
                        </div>
                    </section>
                );
            case 'NIGHT':
                return (
                    <section className="mode-panel-content">
                        <div className="panel-header-replica"><Moon size={14} /> <span>NIGHT OPS</span></div>
                        <div className="mode-panel-body">
                            <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                                className={`action-btn ${nightVision ? 'active' : ''}`} onClick={toggleNightVision}>
                                <Eye size={14} /> NV {nightVision ? 'ON' : 'OFF'}
                            </motion.button>
                            <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                                className={`action-btn ${thermalView ? 'active danger' : ''}`} onClick={toggleThermalView}>
                                <Thermometer size={14} /> FLIR {thermalView ? 'ON' : 'OFF'}
                            </motion.button>
                            <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                                className={`action-btn ${enhancedContrast ? 'active' : ''}`} onClick={toggleEnhancedContrast}>
                                <Activity size={14} /> CONTRAST+
                            </motion.button>
                            <div className="night-stats">
                                <div className="stat-row"><span>AMBIENT</span><span>0.02 lux</span></div>
                                <div className="stat-row"><span>GAIN</span><span>{isoValue}x</span></div>
                                <div className="stat-row"><span>MODE</span><span>{nightVision ? 'GEN-3 NVG' : thermalView ? 'LWIR' : 'STD'}</span></div>
                            </div>
                        </div>
                    </section>
                );
            case 'EYE':
                return (
                    <section className="mode-panel-content">
                        <div className="panel-header-replica"><Eye size={14} /> <span>VISUAL INTEL</span></div>
                        <div className="mode-panel-body">
                            <button className={`action-btn ${nightVision ? 'active' : ''}`} onClick={toggleNightVision}>
                                <Eye size={14} /> NIGHT VISION
                            </button>
                            <button className={`action-btn ${thermalView ? 'active danger' : ''}`} onClick={toggleThermalView}>
                                <Thermometer size={14} /> THERMAL
                            </button>
                            <div className="slider-group">
                                <label>BRIGHTNESS</label>
                                <input type="range" value={brightnessValue}
                                    onChange={(e) => setBrightnessValue(Number(e.target.value))} min="0" max="100" />
                                <span className="slider-val">{brightnessValue}%</span>
                            </div>
                            <div className="slider-group">
                                <label>ISO / GAIN</label>
                                <input type="range" value={isoValue}
                                    onChange={(e) => setIsoValue(Number(e.target.value))} min="0" max="100" />
                                <span className="slider-val">{isoValue}</span>
                            </div>
                        </div>
                    </section>
                );
            case 'SHIELD':
                return (
                    <section className="mode-panel-content">
                        <div className="panel-header-replica"><ShieldCheck size={14} /> <span>SECURITY OPS</span></div>
                        <div className="mode-panel-body">
                            <div className="security-status-card">
                                <div className="sec-row"><span>FIREWALL</span><span className="status-badge online">ACTIVE</span></div>
                                <div className="sec-row"><span>ENCRYPT</span><span className="status-badge">{encryptionStatus}</span></div>
                                <div className="sec-row"><span>BLOCKED</span><span className="count-highlight">{securityData?.blockedAttempts || '—'}</span></div>
                            </div>
                            <button className="action-btn" onClick={toggleEncryption}>
                                <Lock size={14} /> CYCLE ENCRYPTION
                            </button>
                            <div className="intrusion-log">
                                <label>INTRUSION LOG</label>
                                {intrusionAlerts.slice(0, 3).map((alert, i) => (
                                    <div key={alert.id || i} className={`intrusion-entry ${alert.severity?.toLowerCase()}`}>
                                        <ShieldAlert size={10} />
                                        <span className="intr-type">{alert.type}</span>
                                        <span className="intr-ip">{alert.sourceIP}</span>
                                        <span className={`intr-status ${alert.status?.toLowerCase()}`}>{alert.status}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>
                );
            case 'TAC':
                return (
                    <section className="mode-panel-content">
                        <div className="panel-header-replica"><Target size={14} /> <span>TACTICAL OPS</span></div>
                        <div className="mode-panel-body">
                            <button className={`action-btn ${activeLayers.grid ? 'active' : ''}`} onClick={() => toggleLayer('grid')}>
                                <Map size={14} /> TACTICAL GRID
                            </button>
                            <button className={`action-btn ${activeLayers.weather ? 'active' : ''}`} onClick={() => toggleLayer('weather')}>
                                <Waves size={14} /> WEATHER OVERLAY
                            </button>
                            <div className="tactical-stats">
                                <div className="stat-row"><span>ASSETS</span><span className="count-highlight">{planes.length + satellites.length}</span></div>
                                <div className="stat-row"><span>THREAT</span><span className="status-badge warning">{intelMeshStatus?.threatLevel || 'NOM'}</span></div>
                                <div className="stat-row"><span>NET</span><span>{intelMeshStatus?.networkLoad || '—'}</span></div>
                            </div>
                            {weatherData && (
                                <div className="weather-card">
                                    <label>WEATHER</label>
                                    <div className="stat-row"><span>WIND</span><span>{weatherData.windSpeed}</span></div>
                                    <div className="stat-row"><span>VIS</span><span>{weatherData.visibility}</span></div>
                                    <div className="stat-row"><span>PRECIP</span><span>{weatherData.precipitation}</span></div>
                                </div>
                            )}
                        </div>
                    </section>
                );
            default:
                return (
                    <>
                        <section className="sensor-section">
                            <div className="panel-header-replica"><Sliders size={14} /> <span>SENSORS</span></div>
                            <div className="sliders-tray">
                                <div className="quality-toggle-box">
                                    <label>RENDER QUALITY</label>
                                    <div className="toggle-btn-group">
                                        <button className={qualityMode === 'NORMAL' ? 'active' : ''} onClick={() => setQualityMode('NORMAL')}>NORM</button>
                                        <button className={qualityMode === 'HD' ? 'active' : ''} onClick={() => setQualityMode('HD')}>ULTRA HD</button>
                                    </div>
                                </div>
                                <div className="slider-group">
                                    <label>ISO</label>
                                    <input type="range" value={isoValue} onChange={(e) => setIsoValue(Number(e.target.value))} min="0" max="100" />
                                    <span className="slider-val">{isoValue}</span>
                                </div>
                                <div className="slider-group">
                                    <label>BRIGHT</label>
                                    <input type="range" value={brightnessValue} onChange={(e) => setBrightnessValue(Number(e.target.value))} min="0" max="100" />
                                    <span className="slider-val">{brightnessValue}%</span>
                                </div>
                            </div>
                        </section>
                        <section className="analysis-section mt-4">
                            <div className="panel-header-replica"><BarChart3 size={14} /> <span>ANALYSIS</span></div>
                            <div className="analysis-grid">
                                <div className="stat-circle">
                                    <svg viewBox="0 0 36 36"><path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#00f3ff" strokeWidth="2" strokeDasharray={`${Math.min(planes.length / 3, 100)}, 100`} /></svg>
                                    <span className="stat-val">{Math.min(Math.round(planes.length / 3), 100)}%</span>
                                    <span className="stat-label">ISR</span>
                                </div>
                                <div className="stat-circle">
                                    <svg viewBox="0 0 36 36"><path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#ff9d00" strokeWidth="2" strokeDasharray={`${intelMeshStatus ? parseInt(intelMeshStatus.networkLoad) : 42}, 100`} /></svg>
                                    <span className="stat-val">{intelMeshStatus ? intelMeshStatus.networkLoad : '42%'}</span>
                                    <span className="stat-label">LOAD</span>
                                </div>
                            </div>
                        </section>
                    </>
                );
        }
    };

    return (
        <div className={`hud-root-replica ${visualMode.toLowerCase()}-mode`}>
            {/* Header */}
            <header className="intel-header-top">
                <div className="branding-section">
                    <div className="security-tag"><Lock size={8} style={{marginRight: 3}}/> TS // SI-TK // NOFORN</div>
                    <h1>WORLDVIEW</h1>
                    <div className="coord-ticker">
                        <span>{liveTime.toLocaleTimeString()}</span>
                        <span className={`connection-status ${planes.length > 0 ? 'online' : 'offline'}`}>
                            {planes.length > 0 ? '● LIVE' : '○ OFF'}
                        </span>
                    </div>
                </div>
            </header>

            {/* Mobile FAB Buttons */}
            <div className="mobile-fab-group">
                <button className={`fab-btn ${leftSheetOpen ? 'active' : ''}`}
                    onClick={() => { setLeftSheetOpen(!leftSheetOpen); setRightSheetOpen(false); }}>
                    <Layers size={16} />
                </button>
                <button className={`fab-btn ${rightSheetOpen ? 'active' : ''}`}
                    onClick={() => { setRightSheetOpen(!rightSheetOpen); setLeftSheetOpen(false); }}>
                    <Sliders size={16} />
                </button>
            </div>

            {/* Sheet Backdrop */}
            <div className={`sheet-backdrop ${leftSheetOpen || rightSheetOpen ? 'visible' : ''}`}
                onClick={closeAllSheets} />

            {/* Left Panel */}
            <aside className={`panel-layers-left ${leftSheetOpen ? 'sheet-open' : ''}`}>
                <div className="sheet-handle"></div>
                <div className="panel-header-replica">
                    <Layers size={14} /> <span>Data Layers</span>
                </div>
                <div className="layers-list">
                    {dataLayers.map(layer => (
                        <motion.div key={layer.id}
                            whileHover={{ scale: 1.02, backgroundColor: 'rgba(255,255,255,0.05)' }}
                            whileTap={{ scale: 0.98 }}
                            className={`layer-item-replica ${layer.active ? 'layer-active' : ''}`}
                            onClick={() => toggleLayer(layer.id)}>
                            <div className="layer-info">
                                <span className="layer-icon-wrap">{layer.icon}</span>
                                <span className="layer-name">{layer.label}</span>
                            </div>
                            <div className="layer-status">
                                <span className="count-tag">{layer.count}</span>
                                <div className={`status-switch ${layer.active ? 'on' : ''}`}></div>
                            </div>
                        </motion.div>
                    ))}
                </div>
                <div className="mode-indicator">
                    <span className="mode-dot"></span>
                    <span>MODE: {activeTab}</span>
                </div>
            </aside>

            {/* Right Panel */}
            <aside className={`panel-intel-right ${rightSheetOpen ? 'sheet-open' : ''}`}>
                <div className="sheet-handle" style={{ display: 'block' }}></div>
                <AnimatePresence mode="wait">
                    <motion.div key={activeTab}
                        initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.2 }}>
                        {renderModePanel()}
                    </motion.div>
                </AnimatePresence>
                <div className="bottom-coord-ticker">
                    <Crosshair size={10} />
                    <span>GRID: 18S UJ 2341 5432</span>
                </div>
            </aside>

            {/* Asset Detail removed - handled by FlightDetail component */}

            {/* Bottom Nav */}
            <footer className="nav-footer-pill">
                <div className="nav-pill-container">
                    {bottomNavItems.map(item => (
                        <motion.button key={item.id}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className={`nav-icon-btn ${activeTab === item.id ? 'active' : ''}`}
                            onClick={() => setActiveTab(item.id)}>
                            <div className="icon-wrap">{item.icon}</div>
                            <span className="icon-label">{item.label}</span>
                        </motion.button>
                    ))}
                </div>
            </footer>
        </div>
    );
};

export default HUD;
