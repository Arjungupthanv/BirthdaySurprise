import React from 'react';
import coupleImg from '../assets/badminton_couple.png';

const BadmintonScene = ({ onNext }) => {
    return (
        <div style={{
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
            position: 'relative'
        }}>
            <h2 style={{
                color: '#008F7A',
                marginBottom: '20px',
                zIndex: 10
            }}>Us Together ❤️</h2>

            <div style={{
                position: 'relative',
                width: '100%',
                maxWidth: '350px',
                marginBottom: '30px'
            }}>
                <img
                    src={coupleImg}
                    alt="Playing Badminton"
                    style={{
                        width: '100%',
                        height: 'auto',
                        borderRadius: '20px',
                        boxShadow: '0 10px 20px rgba(0,0,0,0.1)',
                        animation: 'fadeIn 1s ease-out'
                    }}
                />
                {/* Floating hearts */}
                <div style={{ position: 'absolute', top: -10, right: -10, fontSize: '2rem', animation: 'float 3s infinite' }}>❤️</div>
                <div style={{ position: 'absolute', bottom: 10, left: -10, fontSize: '1.5rem', animation: 'float 4s infinite 1s' }}>💖</div>
            </div>

            <button
                onClick={onNext}
                style={{
                    background: 'white',
                    color: '#008F7A',
                    border: '2px solid #008F7A',
                    padding: '10px 30px',
                    borderRadius: '30px',
                    fontSize: '1rem',
                    fontWeight: 'bold',
                    cursor: 'pointer',
                    zIndex: 10
                }}
            >
                Continue &rarr;
            </button>

            <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
        </div>
    );
};

export default BadmintonScene;
