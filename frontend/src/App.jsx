import React, { useState, useEffect } from 'react'
import Globe from './components/Globe'
import HUD from './components/HUD'
import AircraftFullView from './components/AircraftFullView'
import LoadingScreen from './components/LoadingScreen'
import OverlaySystem from './components/OverlaySystem'
import useStore from './store/useStore'
import './index.css'

function App() {
    const [isLoading, setIsLoading] = useState(true);
    const { initClientEngine } = useStore();

    useEffect(() => {
        if (!isLoading) {
            // Start the 100% offline simulation engine
            initClientEngine();
        }
    }, [isLoading]);

    return (
        <div className="app-container">
            <div className="scanlines-overlay"></div>
            {isLoading ? (
                <LoadingScreen onComplete={() => setIsLoading(false)} />
            ) : (
                <>
                    <div className="space-background"></div>
                    <Globe />
                    <HUD />
                    <AircraftFullView />
                    <OverlaySystem />
                </>
            )}
        </div>
    );
}

export default App
