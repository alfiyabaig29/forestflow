import React from "react";
import { motion } from "framer-motion";

export default function UsersBar({ users, typingUsers = [], connected = true }) {
  return (
    <motion.div
      className="users-bar"
      initial={{ opacity: 0, x: 10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.35 }}
      style={{
        background: "rgba(8, 20, 14, 0.92)",
        color: "#f4efe2"
      }}
    >
      <div className="status-chip">
        <span className={connected ? "pulse-dot on" : "pulse-dot off"}></span>
        {connected ? "Connected" : "Offline"}
      </div>

      <div className="users-title">
        <span>{users.length} online</span>
        {typingUsers.length > 0 && <small>{typingUsers.join(", ")} typing...</small>}
      </div>

      <div className="avatars">
        {users.slice(0, 6).map((u) => (
          <div key={u.id} className="avatar" title={u.name}>
            {u.name?.[0]?.toUpperCase() || "U"}
          </div>
        ))}
      </div>
    </motion.div>
  );
}