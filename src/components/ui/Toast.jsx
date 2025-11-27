import { motion, AnimatePresence } from "framer-motion";
import { Check } from "lucide-react";

const toastVariants = {
  hidden: {
    opacity: 0,
    y: 16,
    scale: 0.95,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.2,
      ease: [0.215, 0.61, 0.355, 1],
    },
  },
  exit: {
    opacity: 0,
    y: 8,
    scale: 0.95,
    transition: {
      duration: 0.15,
      ease: [0.215, 0.61, 0.355, 1],
    },
  },
};

export function Toast({ show, message = "Saved automatically" }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          variants={toastVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 px-4 py-2.5 bg-gray-900 text-white text-sm font-medium rounded-full shadow-lg"
        >
          <Check size={16} strokeWidth={2} className="text-green-400" />
          {message}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
