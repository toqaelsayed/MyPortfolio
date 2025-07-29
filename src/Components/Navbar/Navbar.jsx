import React, { useState, useEffect } from "react";
import "./Navbar.scss";
import { motion } from "framer-motion";
import Sidebar from "../Sidebar/Sidebar";

const Navbar = () => {
  const [redirectUrl, setRedirectUrl] = useState(null);

  // Handle redirection when the URL state changes
  useEffect(() => {
    if (redirectUrl) {
      window.location.href = redirectUrl;
    }
  }, [redirectUrl]);

  // Function to update the redirect URL
  const handleRedirect = (url) => {
    setRedirectUrl(url);
  };

  return (
    <div className="Navbar">
      {/* Sidebar */}
      <Sidebar />
      <div className="wrapper">
        <motion.span
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 2 }}
        >
          ToQa ELsayed
        </motion.span>
        <div className="social">
          <img
            src="/linkIn.png"
            alt="linkedin"
            onClick={() => handleRedirect("https://www.linkedin.com/in/toqaelsayed/")}
          />
          <img
            src="/github.png"
            alt="github"
            onClick={() => handleRedirect("https://https://github.com/toqaelsayed")}
          />
          <img
            src="/mail.png"
            alt="mail"
            onClick={() => handleRedirect("mailto:tokaelsayed31@gmail.com")}
          />
          <img
            src="/elharefa.png"
            alt="elharefa"
            onClick={() => handleRedirect("https://www.elharefa.com/en/freelancers/p/tokaelsayed")}
          />
          <img
            src="/phone.png"
            alt="phone"
            onClick={() => handleRedirect("tel:01096756838")}
          />
        </div>
      </div>
    </div>
  );
};

export default Navbar;
