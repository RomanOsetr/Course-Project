import '../../App.css';
import './Nav.css'
import { Link, Routes, Route } from 'react-router-dom';
import MemoryGame from '../../Components/MemoryGame/memoryGame.jsx'
export default function Nav() {

    return (
        <div className="nav">

            <Link to="/">
                <h3>Home</h3>
            </Link>
            <Link to="/memoryGame">
                <h3>Memory Game</h3>
            </Link>
            <Link to="/seaBattle">
                <h3>Sea Battle</h3>
            </Link>
        </div>
    )
}