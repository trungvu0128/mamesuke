import { useEffect, useRef, useState } from 'react';

const TRAIL_LIMIT = 8;

export default function Cursor() {
  const cursorRef = useRef(null);
  const [trails, setTrails] = useState([]);

  useEffect(() => {
    const move = (e) => {
      if (cursorRef.current) {
        cursorRef.current.style.left = e.clientX + 'px';
        cursorRef.current.style.top  = e.clientY + 'px';
      }

      const id = Date.now() + Math.random();
      setTrails((prev) => [...prev.slice(-TRAIL_LIMIT), { id, x: e.clientX, y: e.clientY }]);
      setTimeout(() => {
        setTrails((prev) => prev.filter((t) => t.id !== id));
      }, 520);
    };

    window.addEventListener('mousemove', move);
    return () => window.removeEventListener('mousemove', move);
  }, []);

  return (
    <>
      <div ref={cursorRef} className="custom-cursor">🐾</div>
      {trails.map((t) => (
        <div
          key={t.id}
          className="cursor-trail"
          style={{ left: t.x, top: t.y }}
        >
          🥛
        </div>
      ))}
    </>
  );
}
