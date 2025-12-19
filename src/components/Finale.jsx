import React from 'react';

const Finale = () => {
    return (
        <div style={{
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            padding: '20px',
            textAlign: 'center',
            animation: 'fadeIn 2s'
        }}>
            <h1 style={{
                fontSize: '3rem',
                color: '#FF6F91',
                marginBottom: '20px',
                fontFamily: 'cursive'
            }}>
                Happy Birthday!
            </h1>

            <div style={{
                background: 'rgba(255,255,255,0.6)',
                padding: '30px',
                borderRadius: '20px',
                boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
                maxWidth: '100%'
            }}>
                <p style={{ fontSize: '1.2rem', lineHeight: '1.6', color: '#555' }}>
                    To my favorite person,
                    <br /><br />
                    I hope this little surprise made you smile.
                    Playing badminton with you, laughing with you, and just being with you
                    makes every day special.
                    <br /><br />
                    I will always be there for you, cheering you on.
                    <br /><br />
                    <strong>I love you! ❤️</strong>
                </p>
            </div>

            {/* Confetti effect can be added here or via CSS */}
            <div className="confetti" />

            <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `}</style>
        </div>
    );
};

export default Finale;
