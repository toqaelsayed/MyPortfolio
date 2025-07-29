import { useEffect, useState } from 'react';
import {motion} from 'framer-motion'
import './Cursor.scss';

const Cursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    // Define the event handler for mousemove
    const mouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    // Add the event listener
    window.addEventListener('mousemove', mouseMove);

    // Clean up the event listener when the component unmounts
    return () => {
      window.removeEventListener('mousemove', mouseMove);
    };
  }, []); // Empty dependency array ensures this runs only on mount and unmount

  console.log(position); // Log the current cursor position for debugging

  return <motion.div className="cursor" style={{ left: position.x, top: position.y }} ></motion.div>;
};

export default Cursor;
