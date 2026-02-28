import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './MemoryHard.css'

export default function MemoryHard() {
    const navigate = useNavigate();

    const generateCards = () => {
        const base = [1, 2, 3, 4, 5, 6, 7, 8];
        const doubled = [...base, ...base];
        for (let i = doubled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [doubled[i], doubled[j]] = [doubled[j], doubled[i]];
        }

        return doubled;
    };

    const [cards] = useState(generateCards);
    const [flipped, setFlipped] = useState([]);
    const [matched, setMatched] = useState([]);
    const [active, setActive] = useState([]);
    const [moves, setMoves] = useState(0);
    const [time, setTime] = useState(0);
    const [gameStarted, setGameStarted] = useState(false);
    const [gameWon, setGameWon] = useState(false);

    useEffect(() => {
        let interval;
        if (gameStarted && !gameWon) {
            interval = setInterval(() => {
                setTime(prev => prev + 1);
            }, 1000);
        }
        return () => clearInterval(interval);
    }, [gameStarted, gameWon]);

    useEffect(() => {
        if (matched.length === cards.length && cards.length > 0) {
            setGameWon(true);
        }
    }, [matched, cards]);

    function formatTime(seconds) {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    }
// gpt
    function playMatchSound() {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const now = audioContext.currentTime;
        
        // success - два высоких коротких звука
        // Первый звук
        const osc1 = audioContext.createOscillator();
        osc1.frequency.setValueAtTime(800, now);
        
        const gain1 = audioContext.createGain();
        gain1.gain.setValueAtTime(0.3, now);
        gain1.gain.setValueAtTime(0, now + 0.1);
        
        osc1.connect(gain1);
        gain1.connect(audioContext.destination);
        
        osc1.start(now);
        osc1.stop(now + 0.1);
        
        // Второй звук выше
        const osc1b = audioContext.createOscillator();
        osc1b.frequency.setValueAtTime(1200, now + 0.15);
        
        const gain1b = audioContext.createGain();
        gain1b.gain.setValueAtTime(0.3, now + 0.15);
        gain1b.gain.setValueAtTime(0, now + 0.25);
        
        osc1b.connect(gain1b);
        gain1b.connect(audioContext.destination);
        
        osc1b.start(now + 0.15);
        osc1b.stop(now + 0.25);
    }

    function playNoMatchSound() {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const now = audioContext.currentTime;
        
        // fail - один низкий длинный звук
        const osc2 = audioContext.createOscillator();
        osc2.frequency.setValueAtTime(150, now);
        
        const gain2 = audioContext.createGain();
        gain2.gain.setValueAtTime(0.3, now);
        gain2.gain.setValueAtTime(0, now + 0.4);
        
        osc2.connect(gain2);
        gain2.connect(audioContext.destination);
        
        osc2.start(now);
        osc2.stop(now + 0.4);
    }

    function resetGame() {
        window.location.reload();
    }

    function handleFlip(idx) {
        if (flipped.includes(idx) || matched.includes(idx) || active.length === 2) return;

        if (!gameStarted) {
            setGameStarted(true);
        }

        const newActive = [...active, idx];
        setActive(newActive);
        setFlipped(prev => [...prev, idx]);
        setMoves(prev => prev + 1);

        if (newActive.length === 2) {
            const [i1, i2] = newActive;

            if (cards[i1] === cards[i2]) {
                playMatchSound();
                setMatched(prev => [...prev, i1, i2]);
                setActive([]);
            } else {
                playNoMatchSound();
                setTimeout(() => {
                    setFlipped(prev => prev.filter(i => i !== i1 && i !== i2));
                    setActive([]);
                }, 1000);
            }
        }
    }

    return (
        <div className="mh-container">
            <div className="mh-stats">
                <div className="mh-stat">
                    <span className="mh-label">Час:</span>
                    <span className="mh-value">{formatTime(time)}</span>
                </div>
                <div className="mh-stat">
                    <span className="mh-label">Ходи:</span>
                    <span className="mh-value">{moves}</span>
                </div>
            </div>
            
            <div className="mh-cards">
                {cards.map((card, idx) => (
                    <div
                        key={idx}
                        className={
                            'mh-card' +
                            (matched.includes(idx) ? ' mh-matched' : '') +
                            (flipped.includes(idx) ? ' mh-flipped' : '')
                        }
                        onClick={() => handleFlip(idx)}
                    >
                        {(matched.includes(idx) || flipped.includes(idx)) ? card : ''}
                    </div>
                ))}
            </div>

            {gameWon && (
                <div className="mh-modal-overlay" onClick={(e) => e.stopPropagation()}>
                    <div className="mh-modal">
                        <h2>Гру завершено!</h2>
                        <div className="mh-modal-stats">
                            <div className="mh-modal-stat">
                                <span className="mh-modal-label">Час:</span>
                                <span className="mh-modal-value">{formatTime(time)}</span>
                            </div>
                            <div className="mh-modal-stat">
                                <span className="mh-modal-label">Ходи:</span>
                                <span className="mh-modal-value">{moves}</span>
                            </div>
                        </div>
                        <div className="mh-modal-buttons">
                            <button className="mh-btn mh-btn-primary" onClick={resetGame}>
                                Грати ще раз
                            </button>
                            <button className="mh-btn mh-btn-secondary" onClick={() => navigate('/')}>
                                Вихід в головне меню
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
