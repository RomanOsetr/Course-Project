import './App.css';
import { Link, Routes, Route } from 'react-router-dom';
import MemoryGame from './Components/MemoryGame/memoryGame';
import MemoryNormal from './Components/MemoryGame/MemoryNormal';
import MemoryHard from './Components/MemoryGame/MemoryHard';
import SeaBattle from './Components/SeaBattle/SeaBattle';
import Nav from './Components/Nav/Nav';
import { useState } from 'react';
import { useEffect } from 'react';

export default function App() {
  const [Theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'light';
  });

  const toggleTheme = () => {
    setTheme((prevTheme) => {
      const newTheme = prevTheme === "light" ? "dark" : "light";
      localStorage.setItem('theme', newTheme);
      return newTheme;
    });
  }

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", Theme);
  }, [Theme]);

  return (
    <div className='mainPage'>
      <div className='textCont'>
        <h1>Welcome to ALL GAMES.com</h1>
        <h2>Choose a game to play</h2>
        <button className='theme' onClick={toggleTheme}>Toggle {Theme === "light" ? "Dark" : "Light"} Theme</button>
        <hr />
        <Nav />
        <Routes>
          <Route path="/memoryGame" element={<MemoryGame />} />
          <Route path="/memoryGame/normal" element={<MemoryNormal />} />
          <Route path="/memoryGame/hard" element={<MemoryHard />} />
          <Route path="/seaBattle" element={<SeaBattle />} />
        </Routes>

      </div>
    </div>
  )
}