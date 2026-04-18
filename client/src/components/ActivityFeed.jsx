import React, { useState } from "react";
import { motion } from "framer-motion";

export default function ActivityFeed({ items = [], onEdit, onDelete, onClear }) {
  const [editingId, setEditingId] = useState(null);
  const [draft, setDraft] = useState("");

  const startEdit = (item) => {
    setEditingId(item.id);
    setDraft(item.text);
  };

  const saveEdit = () => {
    if (!editingId) return;
    onEdit?.(editingId, draft);
    setEditingId(null);
    setDraft("");
  };

  return (
    <motion.div
      className="activity-feed"
      initial={{ opacity: 0, x: 10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.35 }}
    >
      <div className="activity-head">
        <h3>Activity Log</h3>
        <button className="tool-btn" onClick={onClear}>
          Clear All
        </button>
      </div>

      <div className="activity-list">
        {items.length > 0 ? (
          items.map((item) => (
            <div key={item.id} className="activity-item">
              {editingId === item.id ? (
                <>
                  <input
                    className="activity-input"
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                  />
                  <div className="activity-actions">
                    <button className="tool-btn" onClick={saveEdit}>
                      Save
                    </button>
                    <button
                      className="tool-btn"
                      onClick={() => {
                        setEditingId(null);
                        setDraft("");
                      }}
                    >
                      Cancel
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <div className="activity-text">{item.text}</div>
                  <div className="activity-actions">
                    <button className="tool-btn" onClick={() => startEdit(item)}>
                      Edit
                    </button>
                    <button className="tool-btn" onClick={() => onDelete?.(item.id)}>
                      Delete
                    </button>
                  </div>
                </>
              )}
            </div>
          ))
        ) : (
          <div className="activity-item">No activity yet.</div>
        )}
      </div>
    </motion.div>
  );
}