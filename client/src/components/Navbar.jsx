import React from "react";

export default function Navbar({
  roomName,
  themeColors,
  onSave,
  onShare,
  onFocus,
  focused,
  onExitFocus,
  onToggleActivity
}) {
  return (
    <div className="navbar" style={{ background: themeColors.card }}>
      <div>
        <h1>{roomName}</h1>
        <p>Collaborative whiteboard</p>
      </div>

      <div className="nav-actions">
        <button className="save-btn" onClick={onSave}>
          Save
        </button>
        <button className="ghost-btn" onClick={onShare}>
          Share
        </button>
        <button className="ghost-btn" onClick={onToggleActivity}>
          Activity Log
        </button>
        <button className="ghost-btn" onClick={onFocus}>
          {focused ? "Unfocus" : "Focus"}
        </button>
        {focused && (
          <button className="exit-focus-btn" onClick={onExitFocus}>
            Exit
          </button>
        )}
      </div>
    </div>
  );
}