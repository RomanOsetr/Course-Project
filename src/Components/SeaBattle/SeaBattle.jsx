import { useState, useEffect } from 'react';
import './sea-battle.css';

const BOARD_SIZE = 10;
const SHIPS = [4, 3, 3, 2, 2, 2, 1, 1, 1, 1];

export default function SeaBattle() {
    const [gameState, setGameState] = useState('setup'); // 'setup', 'playing', 'gameOver'
    const [playerBoard, setPlayerBoard] = useState([]);
    const [computerBoard, setComputerBoard] = useState([]);
    const [playerShots, setPlayerShots] = useState([]);
    const [computerShots, setComputerShots] = useState([]);
    const [currentTurn, setCurrentTurn] = useState('player');
    const [selectedShip, setSelectedShip] = useState(0);
    const [shipRotation, setShipRotation] = useState(false);
    const [gameResult, setGameResult] = useState('');

    const createEmptyBoard = () => //дошка
        Array(BOARD_SIZE * BOARD_SIZE).fill(0); 
        
    const canPlaceShip = (board, x, y, size, horizontal) => { //розташування корабля
        const dx = horizontal ? 1 : 0; 
        const dy = horizontal ? 0 : 1;

        for (let i = -1; i <= size; i++) { //перевірка навколо корабля
            for (let j = -1; j <= 1; j++) {
                const nx = x + dx * i + (horizontal ? 0 : j); //координати клітинки для перевірки
                const ny = y + dy * i + (horizontal ? j : 0);

                if (nx < 0 || ny < 0 || nx >= BOARD_SIZE || ny >= BOARD_SIZE) continue; 

                if (i >= 0 && i < size) { 
                    if (board[(y + dy * i) * BOARD_SIZE + (x + dx * i)] !== 0)
                        return false;
                }

                if (board[ny * BOARD_SIZE + nx] !== 0) 
                    return false;
            }
        }

        return true;
    };

    const placeShip = (board, x, y, size, horizontal, id) => { //розташування корабля на дошці
        const dx = horizontal ? 1 : 0;
        const dy = horizontal ? 0 : 1;
        const newBoard = [...board];

        for (let i = 0; i < size; i++) {
            newBoard[(y + dy * i) * BOARD_SIZE + (x + dx * i)] = id;
        }

        return newBoard;
    };

    const autoPlaceShips = () => { //автоматичне розташування кораблів для комп'ютера
        let board = createEmptyBoard();
        let id = 1;

        for (let size of SHIPS) {
            let placed = false;

            while (!placed) {
                const x = Math.floor(Math.random() * BOARD_SIZE);
                const y = Math.floor(Math.random() * BOARD_SIZE);
                const horizontal = Math.random() > 0.5;

                if (canPlaceShip(board, x, y, size, horizontal)) {
                    board = placeShip(board, x, y, size, horizontal, id++);
                    placed = true;
                }
            }
        }

        return board;
    };

    const checkGameOver = (board, shots) =>
        board.every((cell, index) =>
            cell === 0 || shots.includes(index)
        );

    const randomShot = (shots) => { //постріл компьютера (вибір випадкової вільної клітинки)
        const free = [];
        for (let i = 0; i < BOARD_SIZE * BOARD_SIZE; i++) {
            if (!shots.includes(i)) free.push(i);
        }
        return free[Math.floor(Math.random() * free.length)];
    };

    useEffect(() => {
        setPlayerBoard(createEmptyBoard());
        setComputerBoard(autoPlaceShips());
    }, []);

    const handlePlacementClick = (index) => { //обробка кліку для розташування корабля гравця
        if (gameState !== 'setup') return;

        const x = index % BOARD_SIZE;
        const y = Math.floor(index / BOARD_SIZE);
        const size = SHIPS[selectedShip];

        if (canPlaceShip(playerBoard, x, y, size, shipRotation)) {
            const newBoard = placeShip(playerBoard, x, y, size, shipRotation, selectedShip + 1);
            setPlayerBoard(newBoard);

            if (selectedShip === SHIPS.length - 1) {
                setGameState('playing');
            } else {
                setSelectedShip(selectedShip + 1);
            }
        }
    };

    const handlePlayerShot = (index) => { //обробка пострілу гравця
        if (gameState !== 'playing' || currentTurn !== 'player') return;
        if (playerShots.includes(index)) return;

        const newShots = [...playerShots, index];
        setPlayerShots(newShots);

        if (checkGameOver(computerBoard, newShots)) {
            setGameState('gameOver');
            setGameResult('win');
        } else {
            setCurrentTurn('computer');
        }
    };

    useEffect(() => { //ход компьютера
        if (gameState !== 'playing' || currentTurn !== 'computer') return;

        const shot = randomShot(computerShots);
        const newShots = [...computerShots, shot];
        setComputerShots(newShots);

        if (checkGameOver(playerBoard, newShots)) {
            setGameState('gameOver');
            setGameResult('lose');
        } else {
            setCurrentTurn('player');
        }
    }, [currentTurn]);

    return (
        <div className="sea-battle">
            {gameState === 'setup' && (
                <div className="setup-container">
                    <h3>Розташуйте кораблі</h3>
                    <p>Розмір: {SHIPS[selectedShip]}</p>

                    <button onClick={() => setShipRotation(!shipRotation)}>
                        Обертати {shipRotation ? '↕' : '↔'}
                    </button>

                    <div className="board">
                        {playerBoard.map((cell, index) => (
                            <div
                                key={index}
                                className={`cell ${cell ? 'ship' : ''}`}
                                onClick={() => handlePlacementClick(index)}
                            />
                        ))}
                    </div>
                </div>
            )}

            {gameState === 'playing' && (
                <div className="boards-wrapper">
                    <div>
                        <h4>Ваша дошка</h4>
                        <div className="board">
                            {playerBoard.map((cell, index) => {
                                const shot = computerShots.includes(index);
                                const hasShip = cell !== 0;

                                let className = 'cell';
                                if (shot && hasShip) className += ' hit';
                                else if (shot) className += ' miss';
                                else if (hasShip) className += ' ship';

                                return <div key={index} className={className} />;
                            })}
                        </div>
                    </div>

                    <div>
                        <h4>Дошка противника</h4>

                        <div className="board"
                        style={{
                            gridTemplateColumns: `repeat(${BOARD_SIZE}, 40px)` 
                        }}>
                            {computerBoard.map((cell, index) => {
                                const shot = playerShots.includes(index);

                                let className = 'cell';
                                if (shot && cell !== 0) className += ' hit';
                                else if (shot) className += ' miss';

                                return (
                                    <div
                                        key={index}
                                        className={className}
                                        onClick={() => handlePlayerShot(index)}
                                    />
                                );
                            })}
                        </div>
                    </div>
                </div>
            )}

            {gameState === 'gameOver' && ( 
                <div className="game-over-container">
                    <h3>{gameResult === 'win' ? 'Перемога!' : 'Поразка!'}</h3>
                    <button onClick={() => window.location.reload()}>
                        Почати заново
                    </button>
                </div>
            )}
        </div>
    );
}

