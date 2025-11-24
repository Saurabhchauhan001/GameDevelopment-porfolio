import React, { useEffect, useState } from 'react';
import '../styles/CustomCursor.css';

const CustomCursor = () => {
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [isPointer, setIsPointer] = useState(false);

    useEffect(() => {
        const updateCursor = (e) => {
            setPosition({ x: e.clientX, y: e.clientY });
        };

        const handleMouseOver = (e) => {
            const target = e.target;
            setIsPointer(
                target.tagName === 'A' ||
                target.tagName === 'BUTTON' ||
                target.closest('a') ||
                target.closest('button') ||
                window.getComputedStyle(target).cursor === 'pointer'
            );
        };

        window.addEventListener('mousemove', updateCursor);
        window.addEventListener('mouseover', handleMouseOver);

        return () => {
            window.removeEventListener('mousemove', updateCursor);
            window.removeEventListener('mouseover', handleMouseOver);
        };
    }, []);

    return (
        <>
            <div
                className={`custom-cursor ${isPointer ? 'pointer' : ''}`}
                style={{
                    left: `${position.x}px`,
                    top: `${position.y}px`,
                }}
            >
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                    {/* Game Controller Icon */}
                    <path
                        d="M16 4C10.48 4 6 8.48 6 14C6 16.5 7 18.75 8.5 20.5L10 22V26C10 27.1 10.9 28 12 28H14C15.1 28 16 27.1 16 26V24H16C16 24 16 26 16 26C16 27.1 16.9 28 18 28H20C21.1 28 22 27.1 22 26V22L23.5 20.5C25 18.75 26 16.5 26 14C26 8.48 21.52 4 16 4ZM11 16C9.9 16 9 15.1 9 14C9 12.9 9.9 12 11 12C12.1 12 13 12.9 13 14C13 15.1 12.1 16 11 16ZM19 18H17V20H15V18H13V16H15V14H17V16H19V18Z"
                        fill="currentColor"
                    />
                </svg>
            </div>
            <div
                className={`cursor-dot ${isPointer ? 'pointer' : ''}`}
                style={{
                    left: `${position.x}px`,
                    top: `${position.y}px`,
                }}
            />
        </>
    );
};

export default CustomCursor;
