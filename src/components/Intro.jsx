import React from 'react';

const Intro = ({ onNext }) => {
    return (
        <div style={{
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            textAlign: 'center',
            padding: '20px'
        }}>
            <h1 style={{
                color: '#FF6F91',
                fontSize: '2.5rem',
                marginBottom: '20px',
                textShadow: '2px 2px 0px #fff'
            }}>
                Surprise!
            </h1>
            <p style={{
                fontSize: '1.2rem',
                marginBottom: '40px',
                color: '#845EC2'
            }}>
                A little magical journey awaits...
            </p>
            <button
                onClick={onNext}
                style={{
                    background: 'linear-gradient(45deg, #FF9671, #FFC75F)',
                    border: 'none',
                    padding: '15px 40px',
                    borderRadius: '50px',
                    color: 'white',
                    fontSize: '1.2rem',
                    fontWeight: 'bold',
                    cursor: 'pointer',
                    boxShadow: '0 4px 15px rgba(255, 150, 113, 0.4)',
                    transition: 'transform 0.2s',
                    animation: 'pulse 2s infinite'
                }}
                onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
                onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
            >
                Start
            </button>
            <style>{`
        @keyframes pulse {
          0% { box-shadow: 0 0 0 0 rgba(255, 150, 113, 0.7); }
          70% { box-shadow: 0 0 0 10px rgba(255, 150, 113, 0); }
          100% { box-shadow: 0 0 0 0 rgba(255, 150, 113, 0); }
        }
      `}</style>
        </div>
    );
};

export default Intro;
