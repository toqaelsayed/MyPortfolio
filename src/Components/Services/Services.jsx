import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import './Services.scss';

// Define animation variants
const variants = {
  initial: {
    x: -50,
    y: 100,
    opacity: 0,
  },
  animate: {
    x: 0,
    y: 0,
    opacity: 1,
    transition: {
      duration: 1,
      staggerChildren: 0.1,
    },
  },
};

const Services = () => {
  const [redirectUrl, setRedirectUrl] = useState(null);
  const ref = useRef();

  useEffect(() => {
    if (redirectUrl) {
      window.location.href = redirectUrl;
    }
  }, [redirectUrl]);

  const handleRedirect = (url) => {
    setRedirectUrl(url);
  };

  return (
    <motion.div
      className="services"
      variants={variants}
      initial="initial"
      whileInView="animate"
      ref={ref}
      viewport={{ once: false, amount: 0.25 }} // Scroll trigger animation
    >
      <motion.div className="textContainer" variants={variants}>
        <p>
          Empowering your brand's growth <br />
          with innovative web solutions
        </p>
        <hr />
      </motion.div>

      <motion.div className="titleContainer" variants={variants}>
        <div className="title">
          <img src="/people.jpg" alt="people working" />
          <motion.h1 whileHover={{ color: 'orange' }}>
            <b>Uniqe </b> Ideas
          </motion.h1>
        </div>
        <div className="title">
          <h1>
            <motion.b whileHover={{ color: 'orange' }}>For Your </motion.b>
            Business.
          </h1>
          <button>WHAT WE DO?</button>
        </div>
      </motion.div>

      <motion.div className="listContainer" variants={variants}>
        <motion.div
          className="box"
          whileHover={{ backgroundColor: 'lightgrey', color: 'black' }}
        >
          <h2>React js developer</h2>
          <h4>• sanad</h4>
          <p>
            • Developing new user-face features 
            • Translating designs and wireframes into high quality code 
            • Users should be able to view the optimal layout for the app depending on their device\'s screen size<br />
            • Collaborating with a team of developers.
          </p>
          <button style={{ cursor: 'pointer' }} onClick={() => handleRedirect("https://sanad-co.com/")}>Go</button>
        </motion.div>

        <motion.div
          className="box"
          whileHover={{ backgroundColor: 'lightgrey', color: 'black' }}
        >
          <h2>FrontEnd instructor</h2>
          <h4>• DEPI</h4>
          <p>
            • Monitor and Supervise technical tasks of the front-end course to over 20 students <br />
            • Teaching Frontend fundamentals such as HTML5, CSS3, JavaScript, Bootstrap, and version control (Git & GitHub) for junior and senior CS students
          </p>
          <button style={{ cursor: 'pointer' }} onClick={() => handleRedirect("https://depi.gov.eg/")}>Go</button>
        </motion.div>

        <motion.div
          className="box"
          whileHover={{ backgroundColor: 'lightgrey', color: 'black' }}
        >
          <h2>Web Developer</h2>
          <h4>• Elharefa</h4>
          <p>
            • Designed and implemented dynamic user interfaces using React.js, HTML, CSS, and JavaScript. <br />
            • Improved user engagement by 30% and reduced bounce rates by 15% through enhanced visual aesthetics and responsive design with a good review from the client.
          </p>
          <button style={{ cursor: 'pointer' }} onClick={() => handleRedirect("https://www.elharefa.com/en/freelancers/p/tokaelsayed")}>Go</button>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default Services;
