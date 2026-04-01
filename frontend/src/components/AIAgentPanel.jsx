import React from 'react';
import useStore from '../store/useStore';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu, Terminal, ShieldAlert, Zap } from 'lucide-react';

const AIAgentPanel = () => {
    const { events } = useStore();

    return (
        <div className="ai-agent-panel">
            <div className="agent-header">
                <div className="agent-title">
                    <Cpu size={16} className="pulse-text" />
                    <span>ORCHESTRATOR CLAUDE-3.5-SONNET</span>
                </div>
                <div className="agent-status">
                    <span className="status-dot online"></span>
                    ACTIVE
                </div>
            </div>

            <div className="agent-reasoning-log">
                <div className="log-line typed">
                    <span className="timestamp">[ {new Date().toLocaleTimeString()} ]</span>
                    <span className="prefix">SYSTEM_ORCHESTRATOR:</span>
                    <span className="content">Initalizing Geospatial Analysis Thread...</span>
                </div>
                <div className="log-line">
                    <span className="prefix">SIGNAL_PROCESSOR:</span>
                    <span className="content">Scanning satellite downlink v9... 100% SUCCESS</span>
                </div>
            </div>

            <div className="agent-header mt-4">
                <div className="agent-title">
                    <Zap size={16} className="pulse-text" />
                    <span>ANALYST GEMINI-1.5-PRO</span>
                </div>
            </div>

            <div className="events-feed mt-2">
                <h3 className="section-title">STRATEGIC EVENT LOG</h3>
                <AnimatePresence>
                    {(events || []).map((event) => (
                        <motion.div 
                            key={event.id}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className={`event-item ${event.priority.toLowerCase()}`}
                        >
                            <div className="event-meta">
                                {event.priority === 'CRITICAL' && <ShieldAlert size={14} className="flash-warning" />}
                                <span className="event-type">{event.type}</span>
                                <span className="event-time">{new Date(event.timestamp).toLocaleTimeString()}</span>
                            </div>
                            <div className="event-loc">
                                COORDINATES: {event.coordinates.lat.toFixed(4)}, {event.coordinates.lon.toFixed(4)}
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>
        </div>
    );
};

export default AIAgentPanel;
