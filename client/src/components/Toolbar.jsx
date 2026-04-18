import React from "react";

export default function Toolbar({ exec, fontFamily, setFontFamily, fontSize, setFontSize }) {
  return (
    <div className="toolbar">
      <button className="tool-btn" onClick={() => exec("bold")}>B</button>
      <button className="tool-btn" onClick={() => exec("italic")}>I</button>
      <button className="tool-btn" onClick={() => exec("underline")}>U</button>
      <button className="tool-btn" onClick={() => exec("strikeThrough")}>S</button>
      <button className="tool-btn" onClick={() => exec("insertUnorderedList")}>• List</button>
      <button className="tool-btn" onClick={() => exec("insertOrderedList")}>1. List</button>
      <button className="tool-btn" onClick={() => exec("justifyLeft")}>L</button>
      <button className="tool-btn" onClick={() => exec("justifyCenter")}>C</button>
      <button className="tool-btn" onClick={() => exec("justifyRight")}>R</button>
      <button className="tool-btn" onClick={() => exec("formatBlock")}>Code</button>
      <button className="tool-btn" onClick={() => exec("insertHorizontalRule")}>—</button>

      <select value={fontFamily} onChange={(e) => setFontFamily(e.target.value)} className="mini-select themed-select">
        <option value="Inter">Inter</option>
        <option value="Georgia">Georgia</option>
        <option value="Courier New">Courier New</option>
        <option value="Arial">Arial</option>
      </select>

      <select value={fontSize} onChange={(e) => setFontSize(e.target.value)} className="mini-select themed-select">
        <option value="14px">14</option>
        <option value="16px">16</option>
        <option value="18px">18</option>
        <option value="22px">22</option>
      </select>
    </div>
  );
}