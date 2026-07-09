import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import './AnimatedFolder.css';

export default function AnimatedFolder() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleFolder = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="folder-container">
      <motion.div 
        className="folder"
        onClick={toggleFolder}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        {/* The back of the folder */}
        <div className="folder-back">
          <div className="folder-tab"></div>
          <div className="folder-back-body"></div>
        </div>

        {/* The content popping out of the folder - 3 Fanning Cards */}
        <motion.div 
          className="folder-content card-1 chunky-card"
          initial={{ y: 0, x: 0, rotate: 0, opacity: 0 }}
          animate={isOpen ? { y: -100, x: -100, rotate: -20, opacity: 1, zIndex: 10 } : { y: 0, x: 0, rotate: 0, opacity: 0, zIndex: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          onClick={(e) => e.stopPropagation()} 
        >
          <span className="material-symbols-outlined" style={{ fontSize: '48px', color: 'var(--color-secondary)' }}>pets</span>
          <span className="text-label-md" style={{ color: 'var(--color-on-surface)', textAlign: 'center', marginTop: '12px' }}>Kembara<br/>CeriaQuest</span>
        </motion.div>

        <motion.div 
          className="folder-content card-2 chunky-card"
          initial={{ y: 0, x: 0, rotate: 0, opacity: 0 }}
          animate={isOpen ? { y: -140, x: 0, rotate: 0, opacity: 1, zIndex: 11 } : { y: 0, x: 0, rotate: 0, opacity: 0, zIndex: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 20, delay: 0.05 }}
          onClick={(e) => e.stopPropagation()} 
        >
          <span className="material-symbols-outlined" style={{ fontSize: '48px', color: 'var(--color-tertiary)' }}>calculate</span>
          <span className="text-label-md" style={{ color: 'var(--color-on-surface)', textAlign: 'center', marginTop: '12px' }}>Matematik<br/>Ria</span>
        </motion.div>

        <motion.div 
          className="folder-content card-3 chunky-card"
          initial={{ y: 0, x: 0, rotate: 0, opacity: 0 }}
          animate={isOpen ? { y: -100, x: 100, rotate: 20, opacity: 1, zIndex: 10 } : { y: 0, x: 0, rotate: 0, opacity: 0, zIndex: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 20, delay: 0.1 }}
          onClick={(e) => e.stopPropagation()} 
        >
          <span className="material-symbols-outlined" style={{ fontSize: '48px', color: 'var(--color-error)' }}>palette</span>
          <span className="text-label-md" style={{ color: 'var(--color-on-surface)', textAlign: 'center', marginTop: '12px' }}>Pelukis<br/>Cilik</span>
        </motion.div>

        {/* The front cover of the folder that folds down */}
        <motion.div 
          className="folder-front"
          initial={{ rotateX: 0 }}
          animate={{ rotateX: isOpen ? -60 : 0 }}
          transition={{ type: "spring", stiffness: 200, damping: 15 }}
          style={{ transformOrigin: "bottom center" }}
        >
          <div className="folder-front-body">
            <span className="material-symbols-outlined folder-icon">folder_special</span>
            <h3 className="folder-title text-headline-sm">{isOpen ? "Klik untuk tutup" : "Buka Fail Permainan"}</h3>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
