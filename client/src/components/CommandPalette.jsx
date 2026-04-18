import React from "react";
import { AnimatePresence, motion } from "framer-motion";

export default function CommandPalette({ open, setOpen, onAction }) {
  const actions = [
    { label: "New Document", value: "new" },
    { label: "Export Document", value: "export" },
    { label: "Toggle Focus Mode", value: "focus" },
    { label: "Open Share Modal", value: "share" }
  ];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="palette-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setOpen(false)}
        >
          <motion.div
            className="palette"
            initial={{ y: 20, scale: 0.96 }}
            animate={{ y: 0, scale: 1 }}
            exit={{ y: 20, scale: 0.96 }}
            onClick={(e) => e.stopPropagation()}
          >
            {actions.map((a) => (
              <button key={a.value} className="palette-item" onClick={() => onAction(a.value)}>
                {a.label}
              </button>
            ))}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}