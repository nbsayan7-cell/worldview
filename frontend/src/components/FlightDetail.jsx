import React, { useState, useEffect } from 'react';
import useStore from '../store/useStore';
import { motion, AnimatePresence } from 'framer-motion';
import { 
    X, Plane, MapPin, Clock, Fuel, Gauge, Shield, Users, Lock, Unlock,
    AlertTriangle, Radio, Thermometer, Wind, Eye, Navigation, ChevronRight,
    Settings, Briefcase, User, Package, Info, Anchor, Ruler, Zap
} from 'lucide-react';

const FlightDetail = () => {
    const { selectedAsset, selectedFlightDetail, flightDetailLoading, fetchFlightDetail, clearSelectedAsset } = useStore();
    const [activeTab, setActiveTab] = useState('overview');

    useEffect(() => {
        if (selectedAsset?.id) {
            fetchFlightDetail(selectedAsset.id);
            setActiveTab('overview');
        }
    }, [selectedAsset?.id]);

    if (!selectedAsset) return null;
    const fd = selectedFlightDetail || selectedAsset;
    const isClassified = fd.type === 'MILITARY' || fd.classified;
    const typeColors = { COMMERCIAL: '#00f3ff', MILITARY: '#ff3c00', CARGO: '#ff9d00', DRONE: '#b066ff' };
    const typeColor = typeColors[fd.type] || '#00f3ff';

    const tabs = [
        { id: 'overview', label: 'OVERVIEW', icon: <Plane size={12} /> },
        { id: 'aircraft', label: 'AIRCRAFT', icon: <Settings size={12} /> },
        { id: 'technical', label: 'SYSTEMS', icon: <Gauge size={12} /> },
        { id: 'passengers', label: 'PAX', icon: <Users size={12} /> },
        { id: 'weather', label: 'WX', icon: <Wind size={12} /> },
    ];

    return (
        <AnimatePresence>
            <motion.div className="flight-detail-sheet"
                initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 200 }}>
                
                {/* Header */}
                <div className="fd-header" style={{ borderColor: typeColor }}>
                    <div className="fd-header-top">
                        <div className="fd-type-badge" style={{ background: typeColor, color: '#000' }}>
                            {fd.type || 'UNKNOWN'}
                        </div>
                        <span className="fd-callsign" style={{ color: typeColor }}>{fd.callsign || fd.id}</span>
                        {fd.registration && <span className="fd-reg-tag">{fd.registration}</span>}
                        <button className="fd-close" onClick={clearSelectedAsset}><X size={16} /></button>
                    </div>
                    <div className="fd-route-line">
                        <span className="fd-airport">{fd.origin?.code || '???'}</span>
                        <div className="fd-route-arrow">
                            <div className="fd-route-dash"></div>
                            <Plane size={14} style={{ color: typeColor, transform: 'rotate(90deg)' }} />
                            <div className="fd-route-dash"></div>
                        </div>
                        <span className="fd-airport">{fd.destination?.code || '???'}</span>
                    </div>
                    {fd.airline && <div className="fd-airline">{fd.airline} • {fd.aircraft || fd.aircraftType}</div>}
                </div>

                {/* Tab Bar */}
                <div className="fd-tabs">
                    {tabs.map(t => (
                        <button key={t.id} className={`fd-tab ${activeTab === t.id ? 'active' : ''}`}
                            style={activeTab === t.id ? { borderColor: typeColor, color: typeColor } : {}}
                            onClick={() => setActiveTab(t.id)}>
                            {t.icon} {t.label}
                        </button>
                    ))}
                </div>

                {/* Tab Content */}
                <div className="fd-content">
                    <AnimatePresence mode="wait">
                        <motion.div key={activeTab} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.15 }}>
                            
                            {activeTab === 'overview' && (
                                <div className="fd-overview">
                                    <div className="fd-progress-bar">
                                        <div className="fd-progress-fill" style={{ width: `${(fd.progress || 0) * 100}%`, background: typeColor }}></div>
                                        <span className="fd-phase-label">{fd.phase || '—'}</span>
                                    </div>
                                    <div className="fd-stats-grid">
                                        <div className="fd-stat"><span className="fd-stat-label">ALT</span><span className="fd-stat-value">{fd.altitude?.toLocaleString() || '—'} ft</span></div>
                                        <div className="fd-stat"><span className="fd-stat-label">SPD</span><span className="fd-stat-value">{fd.speed || '—'} kph</span></div>
                                        <div className="fd-stat"><span className="fd-stat-label">HDG</span><span className="fd-stat-value">{Math.round(fd.true_track || 0)}°</span></div>
                                        <div className="fd-stat"><span className="fd-stat-label">V/S</span><span className="fd-stat-value">{fd.vertical_rate || 0} ft/m</span></div>
                                        <div className="fd-stat"><span className="fd-stat-label">DIST</span><span className="fd-stat-value">{fd.distance?.toLocaleString() || '—'} km</span></div>
                                        <div className="fd-stat"><span className="fd-stat-label">FUEL</span><span className="fd-stat-value" style={{ color: (fd.fuelRemaining || 50) < 20 ? '#ff3c00' : typeColor }}>{fd.fuelRemaining || '—'}%</span></div>
                                        <div className="fd-stat"><span className="fd-stat-label">PAX</span><span className="fd-stat-value">{fd.passengerCount || 0}</span></div>
                                        <div className="fd-stat"><span className="fd-stat-label">PROG</span><span className="fd-stat-value">{Math.round((fd.progress || 0) * 100)}%</span></div>
                                    </div>
                                    <div className="fd-route-info">
                                        <div className="fd-airport-detail">
                                            <MapPin size={10} style={{ color: '#39ff14' }} />
                                            <div>
                                                <div className="fd-ap-code">{fd.origin?.code}</div>
                                                <div className="fd-ap-city">{fd.origin?.city}, {fd.origin?.country}</div>
                                                {fd.departureTime && <div className="fd-ap-time">DEP: {new Date(fd.departureTime).toLocaleTimeString()}</div>}
                                            </div>
                                        </div>
                                        <div className="fd-airport-detail">
                                            <MapPin size={10} style={{ color: '#ff3c00' }} />
                                            <div>
                                                <div className="fd-ap-code">{fd.destination?.code}</div>
                                                <div className="fd-ap-city">{fd.destination?.city}, {fd.destination?.country}</div>
                                                {fd.estimatedArrival && <div className="fd-ap-time">ETA: {new Date(fd.estimatedArrival).toLocaleTimeString()}</div>}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* ========== AIRCRAFT SPECS TAB ========== */}
                            {activeTab === 'aircraft' && (
                                <div className="fd-aircraft">
                                    {fd.aircraftSpecs ? (
                                        <>
                                            {/* Aircraft Hero */}
                                            <div className="fd-ac-hero">
                                                <div className="fd-ac-icon-box" style={{ borderColor: typeColor }}>
                                                    <Plane size={32} style={{ color: typeColor }} />
                                                </div>
                                                <div className="fd-ac-hero-info">
                                                    <div className="fd-ac-model" style={{ color: typeColor }}>{fd.aircraftSpecs.model}</div>
                                                    <div className="fd-ac-variant">{fd.aircraftSpecs.variant}</div>
                                                    <div className="fd-ac-mfr">{fd.aircraftSpecs.manufacturer}</div>
                                                </div>
                                            </div>

                                            {/* Registration & Status */}
                                            {fd.registration && (
                                                <div className="fd-ac-reg-bar">
                                                    <div className="fd-ac-reg-item">
                                                        <span className="fd-ac-reg-label">REG</span>
                                                        <span className="fd-ac-reg-value" style={{ color: typeColor }}>{fd.registration}</span>
                                                    </div>
                                                    {fd.age && (
                                                        <div className="fd-ac-reg-item">
                                                            <span className="fd-ac-reg-label">AGE</span>
                                                            <span className="fd-ac-reg-value">{fd.age}</span>
                                                        </div>
                                                    )}
                                                    {fd.seatConfig && (
                                                        <div className="fd-ac-reg-item">
                                                            <span className="fd-ac-reg-label">CONFIG</span>
                                                            <span className="fd-ac-reg-value">{fd.seatConfig}</span>
                                                        </div>
                                                    )}
                                                </div>
                                            )}

                                            {/* Dimensions */}
                                            <div className="fd-section-title"><Ruler size={10} /> DIMENSIONS</div>
                                            <div className="fd-spec-grid">
                                                <div className="fd-spec-item"><span>LENGTH</span><span>{fd.aircraftSpecs.length}</span></div>
                                                <div className="fd-spec-item"><span>WINGSPAN</span><span>{fd.aircraftSpecs.wingspan}</span></div>
                                                <div className="fd-spec-item"><span>HEIGHT</span><span>{fd.aircraftSpecs.height}</span></div>
                                                {fd.aircraftSpecs.wingArea && <div className="fd-spec-item"><span>WING AREA</span><span>{fd.aircraftSpecs.wingArea}</span></div>}
                                            </div>

                                            {/* Performance */}
                                            <div className="fd-section-title"><Zap size={10} /> PERFORMANCE</div>
                                            <div className="fd-spec-grid">
                                                <div className="fd-spec-item"><span>MAX SPEED</span><span>{fd.aircraftSpecs.maxSpeed}</span></div>
                                                <div className="fd-spec-item"><span>CRUISE SPD</span><span>{fd.aircraftSpecs.cruiseSpeed}</span></div>
                                                <div className="fd-spec-item"><span>RANGE</span><span>{fd.aircraftSpecs.range}</span></div>
                                                <div className="fd-spec-item"><span>CEILING</span><span>{fd.aircraftSpecs.ceiling}</span></div>
                                            </div>

                                            {/* Weight */}
                                            <div className="fd-section-title"><Anchor size={10} /> WEIGHT</div>
                                            <div className="fd-spec-grid">
                                                <div className="fd-spec-item"><span>MTOW</span><span>{fd.aircraftSpecs.mtow}</span></div>
                                                {fd.aircraftSpecs.emptyWeight && <div className="fd-spec-item"><span>EMPTY WT</span><span>{fd.aircraftSpecs.emptyWeight}</span></div>}
                                                {fd.aircraftSpecs.maxPayload && <div className="fd-spec-item"><span>MAX PAYLOAD</span><span>{fd.aircraftSpecs.maxPayload}</span></div>}
                                                {fd.aircraftSpecs.maxFuel && <div className="fd-spec-item"><span>MAX FUEL</span><span>{fd.aircraftSpecs.maxFuel}</span></div>}
                                            </div>

                                            {/* Engines */}
                                            <div className="fd-section-title"><Settings size={10} /> POWERPLANT</div>
                                            <div className="fd-engine-spec-card" style={{ borderColor: `${typeColor}33` }}>
                                                <div className="fd-eng-spec-row">
                                                    <span className="fd-eng-spec-label">COUNT</span>
                                                    <span className="fd-eng-spec-val" style={{ color: typeColor }}>{fd.aircraftSpecs.engines?.count}x</span>
                                                </div>
                                                <div className="fd-eng-spec-row">
                                                    <span className="fd-eng-spec-label">TYPE</span>
                                                    <span className="fd-eng-spec-val">{fd.aircraftSpecs.engines?.type}</span>
                                                </div>
                                                <div className="fd-eng-spec-row">
                                                    <span className="fd-eng-spec-label">THRUST</span>
                                                    <span className="fd-eng-spec-val">{fd.aircraftSpecs.engines?.thrust}</span>
                                                </div>
                                            </div>

                                            {/* History */}
                                            <div className="fd-section-title"><Info size={10} /> SERVICE INFO</div>
                                            <div className="fd-spec-grid">
                                                <div className="fd-spec-item"><span>FIRST FLIGHT</span><span>{fd.aircraftSpecs.firstFlight}</span></div>
                                                <div className="fd-spec-item"><span>IN SERVICE</span><span>{fd.aircraftSpecs.inService}</span></div>
                                                <div className="fd-spec-item"><span>COCKPIT CREW</span><span>{fd.aircraftSpecs.cockpitCrew}</span></div>
                                                {fd.aircraftSpecs.cabinCrew && <div className="fd-spec-item"><span>CABIN CREW</span><span>{fd.aircraftSpecs.cabinCrew}</span></div>}
                                                {fd.aircraftSpecs.cargoVolume && <div className="fd-spec-item"><span>CARGO VOL</span><span>{fd.aircraftSpecs.cargoVolume}</span></div>}
                                            </div>

                                            {/* Military-specific */}
                                            {fd.aircraftSpecs.armament && (
                                                <>
                                                    <div className="fd-section-title"><Shield size={10} /> ARMAMENT</div>
                                                    <div className="fd-armament-block" style={{ borderColor: '#ff3c0033' }}>
                                                        <div className="fd-armament-text">{fd.aircraftSpecs.armament}</div>
                                                    </div>
                                                    {fd.aircraftSpecs.stealth && (
                                                        <div className="fd-spec-grid" style={{ marginTop: 8 }}>
                                                            <div className="fd-spec-item"><span>STEALTH</span><span>{fd.aircraftSpecs.stealth}</span></div>
                                                            {fd.aircraftSpecs.avionics && <div className="fd-spec-item"><span>AVIONICS</span><span>{fd.aircraftSpecs.avionics}</span></div>}
                                                        </div>
                                                    )}
                                                </>
                                            )}

                                            {/* Maintenance */}
                                            {fd.totalFlightHours && (
                                                <>
                                                    <div className="fd-section-title"><Clock size={10} /> AIRFRAME LOG</div>
                                                    <div className="fd-spec-grid">
                                                        <div className="fd-spec-item"><span>FLT HOURS</span><span>{fd.totalFlightHours?.toLocaleString() || '—'}</span></div>
                                                        <div className="fd-spec-item"><span>CYCLES</span><span>{fd.totalCycles?.toLocaleString() || '—'}</span></div>
                                                        {fd.lastMaintenance && <div className="fd-spec-item"><span>LAST MX</span><span>{fd.lastMaintenance}</span></div>}
                                                        {fd.nextMaintenance && <div className="fd-spec-item"><span>NEXT MX</span><span style={{ color: '#39ff14' }}>{fd.nextMaintenance}</span></div>}
                                                    </div>
                                                </>
                                            )}
                                        </>
                                    ) : (
                                        <div className="fd-loading">Loading aircraft data...</div>
                                    )}
                                </div>
                            )}

                            {activeTab === 'technical' && (
                                <div className="fd-tech">
                                    {fd.technical ? (
                                        <>
                                            {fd.technical.warnings?.length > 0 && (
                                                <div className="fd-warnings">
                                                    {fd.technical.warnings.map((w, i) => (
                                                        <div key={i} className="fd-warning-item">
                                                            <AlertTriangle size={10} /> {w}
                                                        </div>
                                                    ))}
                                                </div>
                                            )}
                                            <div className="fd-section-title">ENGINES</div>
                                            {fd.technical.engines?.map((eng, i) => (
                                                <div key={i} className="fd-engine-row">
                                                    <span className="fd-eng-id">{eng.id}</span>
                                                    <span className={`fd-eng-status ${eng.status === 'NOMINAL' ? 'ok' : 'warn'}`}>{eng.status}</span>
                                                    <span className="fd-eng-data">N1:{eng.n1} EGT:{eng.egt}</span>
                                                </div>
                                            ))}
                                            <div className="fd-section-title">SYSTEMS</div>
                                            <div className="fd-sys-grid">
                                                <div className="fd-sys-item"><span>FUEL FLOW</span><span>{fd.technical.fuelFlow || '—'}</span></div>
                                                <div className="fd-sys-item"><span>ON BOARD</span><span>{fd.technical.fuelOnBoard || '—'}</span></div>
                                                <div className="fd-sys-item"><span>HYD SYS1</span><span>{fd.technical.hydraulics?.sys1 || '—'}</span></div>
                                                <div className="fd-sys-item"><span>HYD SYS2</span><span>{fd.technical.hydraulics?.sys2 || '—'}</span></div>
                                                <div className="fd-sys-item"><span>MAIN BUS</span><span>{fd.technical.electrical?.mainBus || '—'}</span></div>
                                                <div className="fd-sys-item"><span>BATTERY</span><span>{fd.technical.electrical?.battery || '—'}</span></div>
                                                <div className="fd-sys-item"><span>APU</span><span>{fd.technical.electrical?.apu || '—'}</span></div>
                                                <div className="fd-sys-item"><span>CABIN ALT</span><span>{fd.technical.environmental?.cabinAlt || '—'}</span></div>
                                                <div className="fd-sys-item"><span>CABIN TEMP</span><span>{fd.technical.environmental?.cabinTemp || '—'}</span></div>
                                                <div className="fd-sys-item"><span>SQUAWK</span><span>{fd.technical.comms?.squawk || '—'}</span></div>
                                                <div className="fd-sys-item"><span>VHF1</span><span>{fd.technical.comms?.vhf1 || '—'}</span></div>
                                                <div className="fd-sys-item"><span>SATCOM</span><span>{fd.technical.comms?.satcom || '—'}</span></div>
                                            </div>
                                        </>
                                    ) : (
                                        <div className="fd-loading">Loading technical data...</div>
                                    )}
                                </div>
                            )}

                            {/* ========== PASSENGERS TAB — No password, all data shown ========== */}
                            {activeTab === 'passengers' && (
                                <div className="fd-pax">
                                    {/* Always show passenger count summary */}
                                    <div className="fd-pax-summary-card" style={{ borderColor: `${typeColor}33` }}>
                                        <div className="fd-pax-count">
                                            <Users size={20} style={{ color: typeColor }} />
                                            <span className="fd-pax-total" style={{ color: typeColor }}>{fd.passengerCount || 0}</span>
                                            <span className="fd-pax-label">PASSENGERS</span>
                                        </div>
                                        <div className="fd-pax-classes">
                                            <div className="fd-class-item">
                                                <span>First</span>
                                                <span style={{ color: '#ffd700' }}>{fd.firstClass || 0}</span>
                                            </div>
                                            <div className="fd-class-item">
                                                <span>Business</span>
                                                <span style={{ color: '#00f3ff' }}>{fd.businessClass || 0}</span>
                                            </div>
                                            <div className="fd-class-item">
                                                <span>Economy</span>
                                                <span>{fd.economyClass || 0}</span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Cabin Summary */}
                                    {fd.cabinSummary && (
                                        <>
                                            <div className="fd-section-title"><Briefcase size={10} /> CABIN SUMMARY</div>
                                            <div className="fd-spec-grid">
                                                <div className="fd-spec-item"><span>LOAD FACTOR</span><span style={{ color: typeColor }}>{fd.cabinSummary.loadFactor}</span></div>
                                                <div className="fd-spec-item"><span>INFANTS</span><span>{fd.cabinSummary.infants}</span></div>
                                                <div className="fd-spec-item"><span>CHILDREN</span><span>{fd.cabinSummary.children}</span></div>
                                                <div className="fd-spec-item"><span>WHEELCHAIRS</span><span>{fd.cabinSummary.wheelchairs}</span></div>
                                                <div className="fd-spec-item"><span>SPECIAL MEALS</span><span>{fd.cabinSummary.specialMeals}</span></div>
                                                <div className="fd-spec-item"><span>FREQ FLYERS</span><span>{fd.cabinSummary.frequentFlyers}</span></div>
                                                <div className="fd-spec-item"><span>CONNECTING</span><span>{fd.cabinSummary.connectingPax}</span></div>
                                                <div className="fd-spec-item"><span>BAGS</span><span>{fd.cabinSummary.bagsChecked}</span></div>
                                                <div className="fd-spec-item"><span>BAG WEIGHT</span><span>{fd.cabinSummary.totalBagWeight}</span></div>
                                            </div>
                                        </>
                                    )}

                                    {/* Crew */}
                                    {fd.crew && (
                                        <div className="fd-crew-section">
                                            <div className="fd-section-title"><User size={10} /> CREW</div>
                                            {fd.crew.map((c, i) => (
                                                <div key={i} className="fd-crew-row-enhanced">
                                                    <div className="fd-crew-avatar" style={{ background: `${typeColor}22`, borderColor: `${typeColor}44` }}>
                                                        <User size={12} style={{ color: typeColor }} />
                                                    </div>
                                                    <div className="fd-crew-details">
                                                        <div className="fd-crew-name-enhanced">{c.name}</div>
                                                        <div className="fd-crew-meta">
                                                            <span className="fd-crew-role-tag" style={{ color: typeColor }}>{c.role}</span>
                                                            <span className="fd-crew-hrs-tag">{c.flightHours?.toLocaleString()}h</span>
                                                            {c.license && <span className="fd-crew-lic-tag">{c.license}</span>}
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    )}

                                    {/* Passenger manifest */}
                                    {fd.passengers && fd.passengers.length > 0 && (
                                        <>
                                            <div className="fd-section-title"><Users size={10} /> MANIFEST ({fd.passengers.length} pax shown)</div>
                                            <div className="fd-pax-list">
                                                {fd.passengers.slice(0, 50).map((p, i) => (
                                                    <div key={i} className="fd-pax-row-enhanced">
                                                        <span className="fd-pax-seat-tag" style={{ 
                                                            background: p.class === 'First' ? '#ffd70022' : p.class === 'Business' ? '#00f3ff15' : 'rgba(255,255,255,0.05)',
                                                            color: p.class === 'First' ? '#ffd700' : p.class === 'Business' ? '#00f3ff' : 'var(--text-dim)',
                                                            borderColor: p.class === 'First' ? '#ffd70044' : p.class === 'Business' ? '#00f3ff33' : 'rgba(255,255,255,0.08)'
                                                        }}>{p.seat}</span>
                                                        <div className="fd-pax-info-col">
                                                            <span className="fd-pax-name">{p.name}</span>
                                                            <span className="fd-pax-sub">
                                                                {p.nationality} • Age {p.age}
                                                                {p.freqFlyer && <span className="fd-ff-badge">★ FF</span>}
                                                                {p.specialReq && <span className="fd-special-badge">⚠ {p.specialReq}</span>}
                                                            </span>
                                                        </div>
                                                        <span className="fd-pax-class-tag" style={{
                                                            background: p.class === 'First' ? '#ffd70022' : p.class === 'Business' ? '#00f3ff15' : 'rgba(255,255,255,0.05)',
                                                            color: p.class === 'First' ? '#ffd700' : p.class === 'Business' ? '#00f3ff' : 'var(--text-dim)',
                                                        }}>{p.class[0]}</span>
                                                        <span className="fd-pax-meal">{p.meal?.[0]}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        </>
                                    )}

                                    {/* Drone - no passengers */}
                                    {fd.type === 'DRONE' && (
                                        <div className="fd-no-pax">
                                            <Plane size={24} style={{ color: typeColor, opacity: 0.5 }} />
                                            <div className="fd-no-pax-text">UNMANNED VEHICLE</div>
                                            <div className="fd-no-pax-sub">No passenger manifest for UAV operations</div>
                                        </div>
                                    )}

                                    {/* Military - classified banner */}
                                    {isClassified && fd.type !== 'DRONE' && !fd.passengers && (
                                        <div className="fd-classified-block">
                                            <Shield size={24} style={{ color: '#ff3c00' }} />
                                            <div className="fd-classified-text">CLASSIFIED MANIFEST</div>
                                            <div className="fd-classified-sub">Crew: {fd.passengerCount || '—'} personnel aboard</div>
                                        </div>
                                    )}
                                </div>
                            )}

                            {activeTab === 'weather' && (
                                <div className="fd-weather">
                                    {fd.localWeather ? (
                                        <>
                                            <div className="fd-wx-main">
                                                <Thermometer size={20} style={{ color: typeColor }} />
                                                <span className="fd-wx-temp">{fd.localWeather.temp}°C</span>
                                                <span className="fd-wx-cond">{fd.localWeather.condition}</span>
                                            </div>
                                            <div className="fd-wx-grid">
                                                <div className="fd-wx-item"><span>WIND</span><span>{fd.localWeather.wind}</span></div>
                                                <div className="fd-wx-item"><span>HUMIDITY</span><span>{fd.localWeather.humidity}%</span></div>
                                                <div className="fd-wx-item"><span>VISIBILITY</span><span>{fd.localWeather.visibility}</span></div>
                                                <div className="fd-wx-item"><span>TURBULENCE</span><span className={fd.localWeather.turbulence === 'Severe' ? 'fd-wx-severe' : ''}>{fd.localWeather.turbulence}</span></div>
                                                <div className="fd-wx-item"><span>ICING</span><span>{fd.localWeather.icing}</span></div>
                                            </div>
                                        </>
                                    ) : (
                                        <div className="fd-loading">Loading weather...</div>
                                    )}
                                </div>
                            )}
                        </motion.div>
                    </AnimatePresence>
                </div>
            </motion.div>
        </AnimatePresence>
    );
};

export default FlightDetail;
