import { useState } from "react";
import "./App.css";

function App() {
  const [clicks, setClicks] = useState(0);
  const [level, setLevel] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const needed = level * 10;

  const handleClick = () => {
    const newClicks = clicks + 1;
    setClicks(newClicks);

    if (newClicks >= needed) {
      setLevel(level + 1);
      setClicks(0);
    }

    const move = 40 + level * 10;
    const dx = (Math.random() - 0.5) * move;
    const dy = (Math.random() - 0.5) * move;
    setPosition({ x: position.x + dx, y: position.y + dy });
  };

  const scale = (1 - clicks * 0.01);

  return (
    <div className="wrapper">
      <div className="panel">
        <div className="info">
          Уровень: {level} — нужно кликов: {needed - clicks}
        </div>

        <div className="button-zone">
          <div
            className="click-area"
            style={{
              transform: `translate(${position.x}px, ${position.y}px) scale(${scale})`
            }}
          >
            <button className="btn" onClick={handleClick}>тык</button>
          </div>
        </div>

        <div className="footer">
          Блин смешная кнопка вообще да прикол
        </div>
      </div>
    </div>
  );
}

export default App;
