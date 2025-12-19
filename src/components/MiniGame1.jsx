import React, { useState } from 'react';

const MiniGame1 = ({ onNext }) => {
    const [selected, setSelected] = useState(null);
    const [isCorrect, setIsCorrect] = useState(false);

    const options = [
        { id: 'a', text: 'Doing Laundry' },
        { id: 'b', text: 'Playing Badminton' },
        { id: 'c', text: 'Paying Bills' }
    ];

    const handleSelect = (id) => {
        setSelected(id);
        if (id === 'b') {
            setIsCorrect(true);
            setTimeout(onNext, 1500); // Auto advance after 1.5s
        } else {
            setIsCorrect(false);
        }
    };

    return (
        <div style={{
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
            textAlign: 'center'
        }}>
            <h2 style={{ color: '#6B5B95', marginBottom: '30px' }}>
                Quiz Time! 🧠
            </h2>
            <p style={{ fontSize: '1.1rem', marginBottom: '20px' }}>
                What is our favorite sport to play together?
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', width: '100%' }}>
                {options.map((opt) => (
                    <button
                        key={opt.id}
                        onClick={() => handleSelect(opt.id)}
                        style={{
                            padding: '15px',
                            borderRadius: '15px',
                            border: '2px solid #FFD1DC',
                            background: selected === opt.id
                                ? (isCorrect && opt.id === 'b' ? '#77DD77' : '#FF6961')
                                : 'white',
                            color: selected === opt.id ? 'white' : '#6B5B95',
                            fontSize: '1rem',
                            cursor: 'pointer',
                            transition: 'all 0.3s'
                        }}
                    >
                        {opt.text}
                    </button>
                ))}
            </div>

            {selected && !isCorrect && (
                <p style={{ color: '#FF6961', marginTop: '10px' }}>Try again! 🙈</p>
            )}
            {isCorrect && (
                <p style={{ color: '#77DD77', marginTop: '10px', fontWeight: 'bold' }}>Correct! Yay! 🎉</p>
            )}
        </div>
    );
};

export default MiniGame1;
