import React from "react";
import { motion, AnimatePresence } from "framer-motion";

const ConfirmModal = ({ show, onCancel, onConfirm, message }) => {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="modal-content"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <h3>Confirm Delete</h3>
            <p>{message}</p>
            <div className="modal-actions">
              <button className="cancel" onClick={onCancel}>
                Cancel
              </button>
              <button className="confirm" onClick={onConfirm}>
                Delete
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ConfirmModal;
