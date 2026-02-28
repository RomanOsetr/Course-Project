import './memoryGame.css'
import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function MemoryGame() {
    const [showRules, setShowRules] = useState(false);

    return (<div className='memory'>
        <h2>Welcome to memory game!</h2>
        <div className="buttons">

            <button className='rules' onClick={() => setShowRules(!showRules)}>{showRules ? 'Hide rules' : 'Show rules'}</button>
            <Link to="/memoryGame/normal"><button className='play'>Play normal mode</button></Link>
            <Link to="/memoryGame/hard"><button className='play'>Play hard mode</button></Link>
        </div>
        {showRules && <div className='rulesText'>

                <h3>Rules:</h3>
                <p><span>Gameplay: </span> Players take turns flipping over two cards at a time to find a matching pair.</p>
                <p><span>Matches:</span> If the cards match, the player keeps the pair and goes again.</p>
                <p><span>No Match:</span> If they do not match, the cards are turned face down in their original positions, and the turn passes to the next player.</p>
                <p><span>Objective/Winner:</span> The game ends when all cards have been matched. The player with the most pairs wins.</p>

        </div>}
    </div>)
}