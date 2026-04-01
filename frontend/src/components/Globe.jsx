import { useEffect, useRef, useState, useCallback, useMemo } from 'react';
import { Map, Source, Layer, Marker } from 'react-map-gl/maplibre';
import 'maplibre-gl/dist/maplibre-gl.css';
import useStore from '../store/useStore';
import { getNightPolygon } from '../utils/solar';

// Zero-API Free Satellite Style (ESRI + Carto Labels) using MapLibre
const FREE_SATELLITE_STYLE = {
    version: 8,
    sources: {
        'esri-satellite': {
            type: 'raster',
            tiles: ['https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'],
            tileSize: 256,
            minzoom: 2,
            attribution: 'ESRI'
        },
        'carto-labels': {
            type: 'raster',
            tiles: ['https://a.basemaps.cartocdn.com/dark_only_labels/{z}/{x}/{y}@2x.png'],
            tileSize: 256
        },
        'global-clouds': {
            type: 'image',
            url: 'https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/earth_clouds_2048.png',
            coordinates: [
                [-180, 85.0511], [180, 85.0511],
                [180, -85.0511], [-180, -85.0511]
            ]
        }
    },
    layers: [
        {
            id: 'satellite-layer',
            type: 'raster',
            source: 'esri-satellite',
            paint: {
                'raster-opacity': 1.0,
                'raster-contrast': 0.1,
                'raster-saturation': -0.2 // Slightly desaturated for tactical look
            }
        },
        {
            id: 'labels-layer',
            type: 'raster',
            source: 'carto-labels',
            paint: {
                'raster-opacity': 0.8
            }
        },
        {
            id: 'clouds-layer',
            type: 'raster',
            source: 'global-clouds',
            paint: {
                'raster-opacity': 0.45,
                'raster-contrast': 0.5
            }
        }
    ]
};

// Custom solar sync loop
let animationFrame;

const Globe = () => {
    const { 
        planes = [], 
        satellites = [], 
        earthquakes = [],
        selectedAsset, 
        setSelectedAsset, 
        activeLayers = {},
        showRoute,
        visualMode,
        nightVision,
        thermalView
    } = useStore();
    
    const mapRef = useRef();

    const initialViewState = {
        longitude: -97,
        latitude: 38,
        zoom: 2.2,
        pitch: 45,
        bearing: 0
    };

    // Calculate Physical Day/Night Terminator
    const [nightGeoJSON, setNightGeoJSON] = useState(getNightPolygon(new Date()));
    
    useEffect(() => {
        // Update the sun physics shadow every 60 seconds autonomously
        const minTick = setInterval(() => {
            setNightGeoJSON(getNightPolygon(new Date()));
        }, 60000);
        return () => clearInterval(minTick);
    }, []);

    // Physics Layers
    const nightLayer = {
        id: 'night-shadow',
        type: 'fill',
        source: 'night-source',
        paint: {
            'fill-color': '#000000',
            'fill-opacity': 0.55
        }
    };

    // Calculate flight arc (route)
    const routeGeoJSON = useMemo(() => {
        if (!showRoute || !Array.isArray(showRoute) || showRoute.length < 2) return null;
        return {
            type: 'Feature',
            geometry: {
                type: 'LineString',
                coordinates: showRoute.map(p => [p.lng, p.lat])
            }
        };
    }, [showRoute]);

    const routeLayer = {
        id: 'route-line',
        type: 'line',
        source: 'route',
        layout: {
            'line-join': 'round',
            'line-cap': 'round'
        },
        paint: {
            'line-color': '#00f3ff',
            'line-width': 4,
            'line-opacity': 0.8,
            'line-dasharray': [2, 2]
        }
    };

    useEffect(() => {
        return () => {
            if (animationFrame) cancelAnimationFrame(animationFrame);
        };
    }, []);

    const onLoad = useCallback((e) => {
        const map = e.target;
        // Force 3D Globe Projection (MapLibre 4+)
        try {
            map.setProjection({ type: 'globe' });
        } catch(err) {
            console.warn("Globe projection unsupported in this maplibre version");
        }
    }, []);

    // Color filters based on visual mode
    const getFilterStyle = () => {
        if (nightVision) return 'brightness(0.6) contrast(1.4) saturate(0) sepia(1) hue-rotate(80deg)';
        if (thermalView) return 'brightness(0.8) contrast(1.3) saturate(0) sepia(1) hue-rotate(340deg)';
        return 'none';
    };

    return (
        <div className="globe-container h-full w-full relative" style={{ filter: getFilterStyle() }}>
            <Map
                ref={mapRef}
                initialViewState={initialViewState}
                style={{ width: '100vw', height: '100vh', background: 'transparent' }}
                mapStyle={FREE_SATELLITE_STYLE}
                projection="globe"
                onLoad={onLoad}
            >

                {/* Draw Route Path if available */}
                {routeGeoJSON && (
                    <Source id="route" type="geojson" data={routeGeoJSON}>
                        <Layer {...routeLayer} />
                    </Source>
                )}

                {/* Draw Autonomous Day/Night Terminator */}
                {nightGeoJSON && (
                    <Source id="night-source" type="geojson" data={nightGeoJSON}>
                        <Layer {...nightLayer} />
                    </Source>
                )}

                {/* ✈️ Intel Flight Markers */}
                {activeLayers?.flights && Array.isArray(planes) && planes.map((state, index) => {
                    if (!state.latitude || !state.longitude) return null;
                    const flightId = state.id || state.icao24 || `idx-${index}`;
                    const isSelected = selectedAsset && selectedAsset.id === flightId;
                    const isMilitary = state.type === 'MILITARY';
                    const isDrone = state.type === 'DRONE';
                    const markerColor = isMilitary ? '#ff3c00' : isDrone ? '#b066ff' : '#00f3ff';
                    
                    return (
                        <Marker
                            key={`flight-${flightId}`}
                            longitude={state.longitude}
                            latitude={state.latitude}
                            anchor="center"
                            style={{ zIndex: isSelected ? 100 : 10 }}
                        >
                            <div 
                                onClick={(e) => {
                                    e.stopPropagation();
                                    e.preventDefault();
                                    setSelectedAsset({ ...state, id: flightId });
                                }}
                                onTouchEnd={(e) => {
                                    e.stopPropagation();
                                    setSelectedAsset({ ...state, id: flightId });
                                }}
                                style={{ 
                                    cursor: 'pointer',
                                    transform: `rotate(${state.true_track || 0}deg)`,
                                    filter: isSelected ? `drop-shadow(0 0 10px ${markerColor}) drop-shadow(0 0 20px ${markerColor})` : `drop-shadow(0 0 4px ${markerColor})`,
                                    transition: 'all 0.2s ease',
                                    position: 'relative',
                                    zIndex: isSelected ? 100 : 10,
                                    padding: '6px',
                                }}
                            >
                                {/* Airplane SVG — enlarged hit area */}
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={markerColor} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ transform: 'rotate(-45deg)', fill: isSelected ? markerColor : 'rgba(0,0,0,0.5)', pointerEvents: 'none' }}>
                                    <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.2-1.1.7l-1.2 3.6c-.1.4 0 .9.3 1.2l4.6 4.6-2.9 2.9-2.5-.5c-.4-.1-.8.1-1 .5l-1 2c-.1.3 0 .7.3.9l3.5 1 1 3.5c.2.3.6.4.9.3l2-1c.4-.2.6-.6.5-1l-.5-2.5 2.9-2.9 4.6 4.6c.3.3.8.4 1.2.3l3.6-1.2c.5-.2.8-.6.7-1.1z"/>
                                </svg>

                                {isSelected && (
                                    <div style={{
                                        position: 'absolute', top: -8, left: -8, width: 32, height: 32,
                                        border: `1px solid ${markerColor}`, borderRadius: '50%',
                                        animation: 'pulse 1.5s infinite'
                                    }}></div>
                                )}
                            </div>
                        </Marker>
                    );
                })}


                {/* 🛰 Satellite Orbital Markers */}
                {activeLayers?.satellites && Array.isArray(satellites) && satellites.map((sat) => {
                    if (sat.longitude === undefined || sat.latitude === undefined) return null;
                    return (
                        <Marker
                        key={`sat-${sat.id}`}
                        longitude={sat.longitude}
                        latitude={sat.latitude}
                        anchor="center"
                    >
                        <div 
                            className={`sat-marker-intel-replica ${selectedAsset?.id === sat.id ? 'selected' : ''}`}
                            onClick={(e) => {
                                e.originalEvent.stopPropagation();
                                setSelectedAsset(sat);
                            }}
                        >
                            <div className="sat-icon-replica" style={{ background: '#ff9d00', width: 10, height: 10, borderRadius: 2 }}></div>
                        </div>
                    </Marker>
                )})}

                {/* 🌍 Earthquake Markers */}
                {activeLayers?.earthquakes && Array.isArray(earthquakes) && earthquakes.map((eq) => {
                    if (eq.lng === undefined || eq.lat === undefined) return null;
                    return (
                        <Marker
                        key={`eq-${eq.id}`}
                        longitude={eq.lng}
                        latitude={eq.lat}
                        anchor="center"
                    >
                        <div 
                            className={`eq-marker-intel-replica ${selectedAsset?.id === eq.id ? 'selected' : ''}`}
                            onClick={(e) => {
                                e.originalEvent.stopPropagation();
                                setSelectedAsset(eq);
                            }}
                        >
                            <div style={{
                                width: Math.max(10, eq.magnitude * 5),
                                height: Math.max(10, eq.magnitude * 5),
                                borderRadius: '50%',
                                border: '2px solid #ff3c00',
                                backgroundColor: 'rgba(255, 60, 0, 0.4)',
                                boxShadow: '0 0 10px #ff3c00'
                            }}></div>
                        </div>
                    </Marker>
                )})}
            </Map>
            <div className="cinematic-vignette"></div>
        </div>
    );
};

export default Globe;
