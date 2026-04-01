import React from 'react';
import useStore from '../store/useStore';

const OverlaySystem = () => {
    const { visualMode, nightVision, thermalView } = useStore();

    return (
        <div className="overlay-system-container">
            {/* CRT Mode */}
            {visualMode === 'CRT' && (
                <div className="crt-effect active">
                    <div className="scanlines-heavy"></div>
                    <div className="crt-flicker"></div>
                    <div className="crt-vignette"></div>
                    <div className="crt-color-shift"></div>
                </div>
            )}

            {/* Night Mode */}
            {visualMode === 'NIGHT' && (
                <div className="night-effect active">
                    <div className="night-tint"></div>
                    {nightVision && <div className="nv-grain"></div>}
                </div>
            )}

            {/* EO / Enhanced Optical */}
            {visualMode === 'EO' && (
                <div className="eo-effect active">
                    <div className="crosshair-grid"></div>
                    <div className="edge-brighten"></div>
                </div>
            )}

            {/* FLIR / Thermal */}
            {thermalView && (
                <div className="flir-effect active">
                    <div className="heat-grain"></div>
                    <div className="thermal-tint"></div>
                </div>
            )}

            {/* Signal Mode */}
            {visualMode === 'SIGNAL' && (
                <div className="signal-effect active">
                    <div className="signal-pulse-overlay"></div>
                </div>
            )}

            {/* Tactical Mode */}
            {visualMode === 'TACTICAL' && (
                <div className="tactical-effect active">
                    <div className="tactical-grid-overlay"></div>
                </div>
            )}

            {/* Shield Mode */}
            {visualMode === 'SHIELD' && (
                <div className="shield-effect active">
                    <div className="shield-hex-overlay"></div>
                </div>
            )}
        </div>
    );
};

export default OverlaySystem;
