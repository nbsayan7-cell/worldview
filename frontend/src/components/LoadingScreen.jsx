import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const LoadingScreen = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState('INITIALIZING BOOT SEQUENCE...');

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(onComplete, 1000);
          return 100;
        }
        return prev + Math.floor(Math.random() * 15) + 5;
      });
    }, 200);

    const statusTimer = setInterval(() => {
      const statuses = [
        'ESTABLISHING UPLINK...',
        'SYNCING SATELLITE ARRAYS...',
        'DECRYPTING ASSET VECTORS...',
        'ESTABLISHING SECURE PROTOCOLS...',
        'SYSTEM READY.'
      ];
      setStatus(statuses[Math.floor(Math.random() * statuses.length)]);
    }, 800);

    return () => {
      clearInterval(timer);
      clearInterval(statusTimer);
    };
  }, [onComplete]);

  return (
    <div className="loading-screen">
      <div className="loading-content">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="loading-logo"
        >
          <div className="status-dot large pulse"></div>
          <h1>WORLDVIEW</h1>
          <p className="sub-title">GLOBAL ASSET TRACKING SYSTEM</p>
        </motion.div>

        <div className="loading-bar-container">
          <div className="loading-status">{status}</div>
          <div className="loading-bar">
            <motion.div 
              className="loading-progress"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
            />
          </div>
          <div className="loading-percentage">{progress}%</div>
        </div>

        <div className="loading-footer">
          <span>SEC LEVEL: TS // SI-TK // NOFORN</span>
          <span>KERNAL v4.0.0-PROX</span>
        </div>
      </div>
      <div className="scanline"></div>
    </div>
  );
};

export default LoadingScreen;
