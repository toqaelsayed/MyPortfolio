import React, { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion'
import './Contact.scss'
import emailjs from '@emailjs/browser';


const variants = {
    initial: {
        y: 500,
        opacity: 0,
    },
    animate: {
        y: 0,
        opacity: 1,
        transition: {
            duration: 0.5,
            staggerChildren: 0.1,

        }
    }
}

const Contact = () => {
    const ref = useRef();
    const formRef = useRef();
    const [error, setError] = useState(false);
    const [success, setSuccess] = useState(false);


    const isInView = useInView(ref, { margin: '-100px' })
    const sendEmail = (e) => {
        e.preventDefault();

        emailjs
            .sendForm('service_r4yatxw', 'template_hbsz4kh', formRef.current, {
                publicKey: 'cC80fXwPdsKnFv-vV',
            })
            .then(
                () => {
                    console.log('SUCCESS!');
                    setError(false)
                    setSuccess(true)
                },
                (error) => {
                    console.log('FAILED...', error.text);
                    setError(true)
                    setSuccess(false)
                },
            );
    };
    return (
        <motion.div ref={ref} className="contact" variants={variants} initial='initial' whileInView='animate' >
            <motion.div className="textContainer" variants={variants}>
                <motion.h1 variants={variants} >Let's Work Together</motion.h1>
                <motion.div variants={variants} className="item">
                    <h2>Mail</h2>
                    <span>tokaelsayed31@gmail.com</span>
                </motion.div>
                <motion.div variants={variants} className="item">
                    <h2>Address</h2>
                    <span>El-zawia, Egypt</span>
                </motion.div>
                <motion.div variants={variants} className="item">
                    <h2>Phone</h2>
                    <span>+02 01096756838</span>
                </motion.div>
            </motion.div>
            <motion.div className="formContainer">
                <motion.div className="phoneSvg" initial={{ opacity: 1 }} whileInView={{ opacity: 0 }} transition={{ delay: 2, duration: 1 }}>
                <video src="/call.mp4" width={400} height={400} alt="" autoPlay loop muted></video>
                </motion.div>
                <motion.form ref={formRef} onSubmit={sendEmail}
                    initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 3, duration: 1 }}
                >
                    <input type="text" name="name" id="" required placeholder='Name' />
                    <input type="mail" name="email" id="" required placeholder='Email' />
                    <textarea name="message" id="" rows={8} placeholder='Message' />
                    <button>Submit</button>
                    {/* {error==false ?'Success':'Error'} */}
                    {error && 'Error'}
                    {success && 'Success'}
                </motion.form>
            </motion.div>
        </motion.div>
    );
};

export default Contact;