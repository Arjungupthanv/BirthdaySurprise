import React, { useState, useEffect } from 'react';

const MiniGame2 = ({ onNext }) => {
    const [score, setScore] = useState(0);
    const [hearts, setHearts] = useState([]);

    const targetScore = 5;

    useEffect(() => {
        // Spawn hearts
        const interval = setInterval(() => {
            if (score < targetScore) {
                const id = Date.now();
                const left = Math.random() * 80 + 10; // 10% to 90%
                setHearts(prev => [...prev, { id, left, top: -10 }]);
            }
        }, 1000);

        // Initial check in case user clicks fast
        if (score >= targetScore) {
            clearInterval(interval);
            setTimeout(onNext, 1000);
        }

        return () => clearInterval(interval);
    }, [score, onNext]);

    useEffect(() => {
        // Move hearts
        const moveInterval = setInterval(() => {
            setHearts(prev => prev.map(h => ({ ...h, top: h.top + 2 })).filter(h => h.top < 110));
        }, 50);
        return () => clearInterval(moveInterval);
    }, []);

    const catchHeart = (id) => {
        setHearts(prev => prev.filter(h => h.id !== id));
        setScore(s => {
            const newScore = s + 1;
            if (newScore === targetScore) {
                setTimeout(onNext, 500);
            }
            return newScore;
        });
    };

    return (
        <div style={{
            height: '100%',
            width: '100%',
            position: 'relative',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center'
        }}>
            <h2 style={{ color: '#FF6F91', marginTop: '20px', zIndex: 10 }}>
                Catch the Love! ❤️
            </h2>
            <p style={{ zIndex: 10 }}>Score: {score} / {targetScore}</p>

            {hearts.map(heart => (
                <div
                    key={heart.id}
                    onClick={() => catchHeart(heart.id)}
                    style={{
                        position: 'absolute',
                        left: `${heart.left}%`,
                        top: `${heart.top}%`,
                        fontSize: '3rem',
                        cursor: 'pointer',
                        userSelect: 'none',
                        transition: 'top 0.05s linear'
                    }}
                >
                    💖
                </div>
            ))}

            {score >= targetScore && (
                <div style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    fontSize: '2rem',
                    color: '#FF6F91',
                    fontWeight: 'bold',
                    background: 'rgba(255,255,255,0.8)',
                    padding: '20px',
                    borderRadius: '20px',
                    zIndex: 20
                }}>
                    Perfect!
                </div>
            )}
        </div>
    );
};

export default MiniGame2;
