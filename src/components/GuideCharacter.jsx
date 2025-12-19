import React, { useState, useEffect } from 'react';
import characterImg from '../assets/guide_character.png';

const dialogs = {
    intro: "Hi! I'm your birthday guide! I have a special surprise for you. Are you ready?",
    badminton: "Look! It's us playing badminton! We make such a great team, don't we?",
    game1: "Let's test our connection! Can you solve this puzzle?",
    game2: "Catch the falling hearts! Show me how much love you have!",
    finale: "Happy Birthday! You are the most special person in the world!"
};

const GuideCharacter = ({ currentState }) => {
    const [text, setText] = useState("");

    useEffect(() => {
        setText(dialogs[currentState] || "Hello!");
    }, [currentState]);

    return (
        <div style={{
            position: 'absolute',
            bottom: '20px',
            right: '20px',
            zIndex: 100,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-end',
            pointerEvents: 'none' // Let clicks pass through to games
        }}>
            <div style={{
                backgroundColor: 'white',
                padding: '10px 15px',
                borderRadius: '20px 20px 0 20px',
                boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
                marginBottom: '10px',
                maxWidth: '200px',
                fontSize: '0.9rem',
                color: '#6B5B95',
                animation: 'popIn 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                textAlign: 'right'
            }}>
                {text}
            </div>
            <img
                src={characterImg}
                alt="Guide"
                style={{
                    width: '100px',
                    height: 'auto',
                    filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.2))',
                    animation: 'float 3s ease-in-out infinite'
                }}
            />
            <style>{`
        @keyframes popIn {
          from { opacity: 0; transform: scale(0.5) translateY(20px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }
        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
          100% { transform: translateY(0px); }
        }
      `}</style>
        </div>
    );
};

export default GuideCharacter;
