import React, { createContext, useContext, useState, useRef } from 'react';

const SoundContext = createContext();

export const useSoundEffects = () => {
    const context = useContext(SoundContext);
    if (!context) {
        throw new Error('useSoundEffects must be used within SoundProvider');
    }
    return context;
};

export const SoundProvider = ({ children }) => {
    const [isMuted, setIsMuted] = useState(true); // Default muted
    const audioRefs = useRef({});

    // Simple beep sound using Web Audio API
    const playSound = (type = 'hover') => {
        if (isMuted) return;

        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);

        // Different frequencies for different interactions
        const frequencies = {
            hover: 800,
            click: 1200,
            success: 1500,
        };

        oscillator.frequency.value = frequencies[type] || 800;
        oscillator.type = 'sine';

        gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);

        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.1);
    };

    const toggleMute = () => {
        setIsMuted(!isMuted);
    };

    return (
        <SoundContext.Provider value={{ isMuted, playSound, toggleMute }}>
            {children}
        </SoundContext.Provider>
    );
};
