import React, { useRef, useState, useEffect  } from 'react';
import './Portfolio.scss'
import { motion, useScroll, useSpring, useTransform } from 'framer-motion'
const items = [
    {
        id: 1,
        title: 'sanad App',
        img: '/sanad.png',
        demoUrl: 'https://sanad-co.com/',
        desc: 'This website required me to build a web app with framework react js , tailwind css and framer-motion for animation enhanced by seo priciples also incresed performance'
    },
    {
        id: 2,
        title: 'Invoices App',
        img: '/innvoice.png',
        demoUrl:'https://invoices-react-app.netlify.app/',
        desc: '\ Users should be able to view the optimal layout for the app depending on their device\'s screen size, receive form validations when trying to create/edit an invoice, save draft invoices and mark pending invoices as paid, filter invoices by status (draft/pending/paid), and toggle light and dark mode.\''
    }, {
        id: 3,
        title: 'Task Managment App',
        img: '/kebnam.png',
        demoUrl:'https://task-kenbam.netlify.app/',
        desc: 'The website required me to build a web app where users can create, read, update, and delete boards and tasks, mark subtasks as complete, and move tasks between columns '
    }, {
        id: 4,
        title: 'Movie App',
        img: '/movie.png',
        demoUrl:'https://movieapp-test1.netlify.app/',
        desc: 'this will be a IMDB clone created on React App. This React project will provide us the list of upcoming, popular & top rated movies. On clicking on any movie it will show us the detail page of the movie. This React app also have a caraousel at the top for displaying movies as hero banner. '
    }
   
];
const Single = ({ item }) => {
    const ref = useRef();
    const { scrollYProgress } = useScroll({
        target: ref,
        // offset:['start start','end start']
    });

    const [demoUrl, setDemoUrl] = useState(item.demoUrl);

    useEffect(() => {
        // Update the demo URL if needed, for example, based on certain conditions
        setDemoUrl(item.demoUrl); 
    }, [item.demoUrl]);

    const y = useTransform(scrollYProgress, [0, 1], [-300,300]);

    return (
        <section>
        <div className="container">
            <div className="wrapper">
                <div className="imageContainer">
                    <img src={item.img} alt="Project Image" />
                </div>
                <div className="textContainer">
                    <h2>{item.title}</h2>
                    <p>{item.desc}</p>
                    <button onClick={() => window.open(demoUrl, "_blank")}>See Demo</button>
                </div>
            </div>
        </div>
    </section>
    )
}
const Portfolio = () => {
    const ref = useRef();

    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ['end end', 'start start'],
    });

    const scaleX = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,

    });
    return (
        <div className="Portfolio" ref={ref}>
            <div className="progress">
                <h1>Featured Works</h1>
                <motion.div className="progressBar" style={{ scaleX }}>
                </motion.div>
            </div>
            {items.map((item) => (
                <Single item={item} key={item.id} />
            ))}
        </div>
    );
};

export default Portfolio;