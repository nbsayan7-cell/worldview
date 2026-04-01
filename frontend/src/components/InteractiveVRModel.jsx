import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const InteractiveVRModel = ({ sketchfabId, tc, ld }) => {
    const iframeRef = useRef(null);
    const [apiReady, setApiReady] = useState(false);
    
    // 2D Screen coordinates for the holographic labels (initially off-screen)
    const [labels, setLabels] = useState({
        aero:  { x: -1000, y: -1000, title: '[AERODYNAMICS]', val: `LIFT/DRAG: ${(ld.eng1_vib || 1.2).toFixed(2)}` },
        power: { x: -1000, y: -1000, title: '[POWERPLANT]',   val: `THRUST: ${(ld.eng1_n1 || 92).toFixed(1)}%` },
        fuse:  { x: -1000, y: -1000, title: '[FUSELAGE]',     val: `PRESS: ${(ld.cabinPressure || 8.0).toFixed(1)} PSI` }
    });

    const points3D = useRef({ aero: [0,0,0], power: [0,0,0], fuse: [0,0,0] });
    const apiRef = useRef(null);

    useEffect(() => {
        let isMounted = true;

        if (!window.Sketchfab) {
            const script = document.createElement('script');
            script.src = "https://static.sketchfab.com/api/sketchfab-viewer-1.12.1.js";
            script.async = true;
            document.body.appendChild(script);
            script.onload = () => { if (isMounted) initSketchfab(); };
            return () => { isMounted = false; document.body.removeChild(script); };
        } else {
            initSketchfab();
            return () => { isMounted = false; };
        }

        function initSketchfab() {
            if (!iframeRef.current || !window.Sketchfab) return;
            const client = new window.Sketchfab('1.12.1', iframeRef.current);
            
            client.init(sketchfabId, {
                autostart: 1,
                ui_controls: 1,
                ui_infos: 0,
                ui_watermark: 0,
                ui_inspector: 0,
                transparent: 1,
                theme: 'dark',
                success: function onSuccess(api) {
                    apiRef.current = api;
                    api.start();
                    api.addEventListener('viewerready', () => {
                        console.log('Sketchfab Viewer tracking ready for ID:', sketchfabId);
                        
                        setTimeout(() => {
                            if (!isMounted) return;
                            api.getBoundingBox((err, box) => {
                                if (!err && box && box[0] && box[1]) {
                                    const min = box[0];
                                    const max = box[1];
                                    
                                    // Calculate dynamic 3D points inside the model's bounding box
                                    // Aero (Wing)
                                    points3D.current.aero = [(max[0] + min[0])/2, max[1]*0.6, (max[2] + min[2])/2];
                                    // Power (Engine/Bottom)
                                    points3D.current.power = [min[0]*0.5, (max[1]+min[1])/2, min[2]];
                                    // Fuselage (Nose)
                                    points3D.current.fuse = [0, max[1]*0.9, 0];
                                    
                                    update2DPositions(api);
                                    setApiReady(true);
                                }
                            });
                        }, 1000);

                        api.addEventListener('camerachange', () => {
                            if (isMounted) update2DPositions(api);
                        });
                    });
                },
                error: function onError() {
                    console.error('Sketchfab API Error!');
                }
            });
        }

        function update2DPositions(api) {
            let pending = 3;
            const newPos = { aero: {x:0, y:0}, power: {x:0, y:0}, fuse: {x:0, y:0} };
            
            ['aero', 'power', 'fuse'].forEach(key => {
                api.getWorldToScreenCoordinates(points3D.current[key], (err, vec2) => {
                    if (!err && vec2) {
                        newPos[key].x = vec2[0];
                        newPos[key].y = vec2[1];
                    }
                    pending--;
                    if (pending === 0 && isMounted) {
                        setLabels(prev => ({
                            aero:  { ...prev.aero,  x: newPos.aero.x, y: newPos.aero.y },
                            power: { ...prev.power, x: newPos.power.x, y: newPos.power.y },
                            fuse:  { ...prev.fuse,  x: newPos.fuse.x, y: newPos.fuse.y }
                        }));
                    }
                });
            });
        }
    }, [sketchfabId]);

    // Live data updates shouldn't hard-reset the Sketchfab iframe, just update state values
    useEffect(() => {
        setLabels(prev => ({
            aero:  { ...prev.aero,  val: `LIFT/DRAG: ${(ld.eng1_vib || 1.2).toFixed(2)}` },
            power: { ...prev.power, val: `THRUST: ${(ld.eng1_n1 || 92).toFixed(1)}%` },
            fuse:  { ...prev.fuse,  val: `PRESS: ${(ld.cabinPressure || 8.0).toFixed(1)} PSI` }
        }));
    }, [ld.eng1_vib, ld.eng1_n1, ld.cabinPressure]);

    return (
        <div className="im-vr-container">
            <iframe
                ref={iframeRef}
                title="Interactive 3D Aircraft Model"
                className="im-vr-iframe"
                frameBorder="0"
                allowFullScreen
                mozallowfullscreen="true"
                webkitallowfullscreen="true"
                allow="autoplay; fullscreen; xr-spatial-tracking"
                xr-spatial-tracking="true"
                execution-while-out-of-viewport="true"
                execution-while-not-rendered="true"
                web-share="true"
            ></iframe>
            
            {/* True 3D Tracking JARVIS Hologram Overlay */}
            <div className="im-jarvis-overlay">
                <div className="im-target-tl" style={{ borderColor: tc }} />
                <div className="im-target-tr" style={{ borderColor: tc }} />
                <div className="im-target-bl" style={{ borderColor: tc }} />
                <div className="im-target-br" style={{ borderColor: tc }} />
                
                <div className="im-center-reticle" style={{ borderColor: tc }}>
                    <div className="reticle-dot" />
                </div>
                
                <AnimatePresence>
                    {apiReady && (
                        <>
                            {/* Tracking scan points that move over the 3D model */}
                            {['aero', 'power', 'fuse'].map(key => (
                                <div key={key} className="im-holo-scan-point" style={{
                                    position: 'absolute',
                                    left: labels[key].x,
                                    top: labels[key].y,
                                    transform: 'translate(-50%, -50%)',
                                    transition: 'left 0.1s linear, top 0.1s linear',
                                    pointerEvents: 'none',
                                    zIndex: 20
                                }}>
                                    <div className="scan-dot" style={{
                                        width: '8px', height: '8px', borderRadius: '50%',
                                        backgroundColor: key === 'fuse' ? '#39ff14' : tc,
                                        boxShadow: `0 0 10px ${key === 'fuse' ? '#39ff14' : tc}`,
                                        animation: 'pulse 2s infinite'
                                    }} />
                                    <div className="im-holo-label" style={{
                                        position: 'absolute',
                                        top: '15px', left: '15px',
                                        width: 'max-content',
                                        borderLeft: `2px solid ${key === 'fuse' ? '#39ff14' : tc}`,
                                        pointerEvents: 'none'
                                    }}>
                                        <div className="lbl-title" style={{ color: key === 'fuse' ? '#39ff14' : tc }}>{labels[key].title}</div>
                                        <div className="lbl-val">{labels[key].val}</div>
                                    </div>
                                </div>
                            ))}
                        </>
                    )}
                </AnimatePresence>

                <div className="im-hex-stream">
                    <motion.div animate={{ y: [0, -50, 0] }} transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}>
                        {Array.from({length: 10}).map((_, i) => <div key={i}>{Math.random().toString(16).substr(2, 8).toUpperCase()}</div>)}
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default InteractiveVRModel;
