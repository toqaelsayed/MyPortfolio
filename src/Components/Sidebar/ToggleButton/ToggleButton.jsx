import React from 'react';

const ToggleButton = ({ setopen, isOpen }) => {
  return (
    <button
      onClick={() => {
        setopen((prev) => !prev); // Toggle the open state
      }}
    >
      {isOpen ? (
        // Open state SVG
        <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="undefined"><path d="m256-200-56-56 224-224-224-224 56-56 224 224 224-224 56 56-224 224 224 224-56 56-224-224-224 224Z"/></svg>     

      ) : (
        // Close state SVG
        <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="undefined"><path d="M120-240v-80h720v80H120Zm0-200v-80h720v80H120Zm0-200v-80h720v80H120Z"/></svg>

 )}
    </button>
  );
};

export default ToggleButton;
