import React, { useState } from 'react';
import { motion } from 'framer-motion';
import './Sidebar.scss';
import Links from './Links/Links';
import ToggleButton from './ToggleButton/ToggleButton';


const variants = {
    open: {
      clipPath: 'circle(1200px at 50px 50px)',
      transition: {
        delay: 0.5,
        type: 'spring',
        stiffness: 10,
        

      },
    },
    close: {
      clipPath: 'circle(30px at 50px 50px)',
      transition: {
        delay: 0.5,
        type: 'spring',
        stiffness: 400,
        damping: 40,
      },
    },
  };

const Sidebar = () => {
  const [open, setopen] = useState(false);
//   console.log("Sidebar open state:", open);

  return (
    <motion.div className="sidebar" initial='close' animate={open ? 'open' : 'close'}>
      <motion.div className="bg" variants={variants}>
        <Links />
      </motion.div>
      <ToggleButton setopen={setopen} isOpen={open}/>
      
    </motion.div>
  );
};

export default Sidebar;
