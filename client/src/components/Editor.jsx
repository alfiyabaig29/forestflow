import React, { useEffect, useRef } from "react";

export default function Editor({
  content,
  setContent,
  themeColors,
  wordCount,
  charCount,
  onTyping,
  fontFamily,
  setFontFamily,
  fontSize,
  setFontSize,
  notify
}) {
  const editorRef = useRef(null);
  const lastHtmlRef = useRef(content);

  useEffect(() => {
    if (!editorRef.current) return;
    if (editorRef.current.innerHTML !== content) {
      editorRef.current.innerHTML = content;
      lastHtmlRef.current = content;
    }
  }, [content]);

  const handleInput = () => {
    if (!editorRef.current) return;
    const html = editorRef.current.innerHTML;
    if (html !== lastHtmlRef.current) {
      lastHtmlRef.current = html;
      setContent(html);
      onTyping?.();
    }
  };

  const wrapSelection = (tag) => {
    document.execCommand(tag, false);
    handleInput();
  };

  const insertLink = () => {
    const url = window.prompt("Enter URL");
    if (!url) return;
    document.execCommand("createLink", false, url);
    handleInput();
  };

  const clearEditor = () => {
    if (!editorRef.current) return;
    editorRef.current.innerHTML = "<p></p>";
    lastHtmlRef.current = "<p></p>";
    setContent("<p></p>");
    notify?.("Cleared the editor");
  };

  return (
    <div className="editor-shell" style={{ background: themeColors.card }}>
      <div className="editor-toprow">
        <div className="count-pills">
          <span className="pill">Words: {wordCount}</span>
          <span className="pill">Chars: {charCount}</span>
          <span className="pill autosave">Live draft</span>
        </div>
      </div>

      <div className="toolbar">
        <button className="tool-btn" onClick={() => wrapSelection("bold")}>Bold</button>
        <button className="tool-btn" onClick={() => wrapSelection("italic")}>Italic</button>
        <button className="tool-btn" onClick={() => wrapSelection("underline")}>Underline</button>
        <button className="tool-btn" onClick={() => wrapSelection("insertUnorderedList")}>Bullet List</button>
        <button className="tool-btn" onClick={() => wrapSelection("insertOrderedList")}>Numbered List</button>
        <button className="tool-btn" onClick={insertLink}>Link</button>
        <button className="tool-btn" onClick={clearEditor}>Clear</button>

        <select
          className="mini-select"
          value={fontFamily}
          onChange={(e) => setFontFamily(e.target.value)}
        >
          <option value="Inter">Inter</option>
          <option value="Georgia">Georgia</option>
          <option value="Courier New">Courier New</option>
          <option value="Poppins">Poppins</option>
        </select>

        <select
          className="mini-select"
          value={fontSize}
          onChange={(e) => setFontSize(e.target.value)}
        >
          <option value="14px">14px</option>
          <option value="16px">16px</option>
          <option value="18px">18px</option>
          <option value="20px">20px</option>
        </select>
      </div>

      <div className="paper-wrap">
        <div
          ref={editorRef}
          className="editor"
          contentEditable
          suppressContentEditableWarning
          onInput={handleInput}
          style={{
            fontFamily,
            fontSize,
            color: themeColors.text
          }}
        />
      </div>
    </div>
  );
}