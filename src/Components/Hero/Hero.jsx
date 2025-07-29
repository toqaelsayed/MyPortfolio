import React from 'react';
import {motion} from 'framer-motion'
import './Hero.scss'

const textVariants={
    initial:{
        x:-500,
        opacity:0,
    }
    ,
    animate:{
        x:0,
        opacity:1,
        transition:{
            duration:1,
            staggerChildren:0.1
        }
    }
}
const variants={
    initial:{
        x:0,
    }
    ,
    animate:{
        x:'-200%',
        transition:{
            repeat:Infinity,
            repeatType:'mirror',
            duration:20   ,     }
    },
}

const Hero = () => {
    return (
        <div className='hero'>
           <div className="wrapper">
           <motion.div className="textContainer" variants={textVariants} animate='animate' initial='initial' >
                <motion.h2 variants={textVariants}>Software engineer </motion.h2>
                <motion.h1 variants={textVariants}>React js Developer</motion.h1>
                <motion.div className="buttons" variants={textVariants}>
                    <motion.button variants={textVariants}>See the latest works</motion.button>
                    <motion.button variants={textVariants}>Contact Me</motion.button>
                </motion.div>
            </motion.div>
           </div>
           <motion.div className="slidingTextContainer" variants={variants} animate='animate' initial='initial'>
             Designing Resposive UI Components
           </motion.div>
            <div className="imageContainer">
                <img src="/hero.png" alt="hero" />
            </div>
        </div>
    );
};

export default Hero;