import { motion } from 'framer-motion';

export default function MotionButton({ children, className = '', ...props }) {
  return (
    <motion.button
      whileHover={{ scale: props.disabled ? 1 : 1.05 }}
      whileTap={{ scale: props.disabled ? 1 : 0.95 }}
      transition={{ type: 'spring', stiffness: 420, damping: 24 }}
      className={className}
      {...props}
    >
      {children}
    </motion.button>
  );
}
