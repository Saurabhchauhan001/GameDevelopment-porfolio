import React from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { useSoundEffects } from './SoundProvider';
import '../styles/SoundToggle.css';

const SoundToggle = () => {
    const { isMuted, toggleMute } = useSoundEffects();

    return (
        <button
            className="sound-toggle"
            onClick={toggleMute}
            aria-label={isMuted ? 'Unmute sounds' : 'Mute sounds'}
            title={isMuted ? 'Enable Sound Effects' : 'Disable Sound Effects'}
        >
            {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
        </button>
    );
};

export default SoundToggle;
