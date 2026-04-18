import React, { useEffect, useMemo, useState } from "react";
import { themes } from "./theme";
import { useLocalTheme } from "./hooks/useLocalTheme";
import { useSocket } from "./hooks/useSocket";
import Navbar from "./components/Navbar";
import ThemeSwitcher from "./components/ThemeSwitcher";
import UsersBar from "./components/UsersBar";
import Editor from "./components/Editor";
import CommandPalette from "./components/CommandPalette";
import ActivityFeed from "./components/ActivityFeed";

const CONTENT_KEY = "forestflow-docs";
const ACTIVITY_KEY = "forestflow-activity";
const DRAFT_KEY = "forestflow-draft";

export default function App() {
  const socket = useSocket();
  const [theme, setTheme] = useLocalTheme();

  const [draft, setDraft] = useState(() => localStorage.getItem(DRAFT_KEY) || "<p>Welcome to ForestFlow.</p>");
  const [docs, setDocs] = useState(() => {
    const saved = localStorage.getItem(CONTENT_KEY);
    return saved ? JSON.parse(saved) : [];
  });
  const [activity, setActivity] = useState(() => {
    const saved = localStorage.getItem(ACTIVITY_KEY);
    return saved ? JSON.parse(saved) : [];
  });

  const [editingDocId, setEditingDocId] = useState(null);
  const [users, setUsers] = useState([{ id: "a", name: "Anya" }, { id: "c", name: "Cleo" }]);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [typing, setTyping] = useState(false);
  const [focused, setFocused] = useState(false);
  const [connected, setConnected] = useState(true);
  const [activityOpen, setActivityOpen] = useState(true);
  const [fontFamily, setFontFamily] = useState("Inter");
  const [fontSize, setFontSize] = useState("16px");

  const themeColors = themes[theme];
  const roomName = "Forest Room";

  const pushActivity = (msg) => {
    setActivity((prev) => [{ id: crypto.randomUUID(), text: `${new Date().toLocaleTimeString()} - ${msg}` }, ...prev]);
  };

  useEffect(() => {
    socket.emit("join_room", { name: "You" });

    socket.on("users_update", (list) => {
      setUsers([{ id: "a", name: "Anya" }, { id: "c", name: "Cleo" }, ...list]);
      setConnected(true);
    });

    socket.on("theme_update", (themeKey) => setTheme(themeKey));

    return () => {
      socket.off("users_update");
      socket.off("theme_update");
    };
  }, [socket, setTheme]);

  useEffect(() => {
    const t = setTimeout(() => setTyping(false), 900);
    return () => clearTimeout(t);
  }, [typing]);

  useEffect(() => {
    localStorage.setItem(DRAFT_KEY, draft);
  }, [draft]);

  useEffect(() => {
    localStorage.setItem(CONTENT_KEY, JSON.stringify(docs));
  }, [docs]);

  useEffect(() => {
    localStorage.setItem(ACTIVITY_KEY, JSON.stringify(activity));
  }, [activity]);

  useEffect(() => {
    const down = (e) => {
      if (e.ctrlKey && e.key.toLowerCase() === "s") {
        e.preventDefault();
        handleSave();
      }
      if (e.ctrlKey && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen(true);
      }
      if (e.ctrlKey && e.key === "/") {
        e.preventDefault();
        setFocused((p) => !p);
      }
      if (e.key === "Escape") setFocused(false);
    };

    window.addEventListener("keydown", down);
    return () => window.removeEventListener("keydown", down);
  }, [draft, docs, editingDocId]);

  const handleChange = (value) => {
    setDraft(value);
    socket.emit("editor_change", value);
    setTyping(true);
  };

  const handleThemeChange = (value) => {
    setTheme(value);
    socket.emit("theme_change", value);
    pushActivity(`Theme switched to ${themes[value].name}`);
  };

  const handleSave = () => {
    if (!draft.trim()) return;

    const now = new Date().toISOString();
    const title = editingDocId ? (docs.find((d) => d.id === editingDocId)?.title || "Untitled") : `File ${docs.length + 1}`;

    if (editingDocId) {
      setDocs((prev) => prev.map((doc) => (doc.id === editingDocId ? { ...doc, title, content: draft, updatedAt: now } : doc)));
      pushActivity(`Updated ${title}`);
      setEditingDocId(null);
    } else {
      const newDoc = { id: crypto.randomUUID(), title, content: draft, createdAt: now, updatedAt: now };
      setDocs((prev) => [newDoc, ...prev]);
      pushActivity(`Saved ${title}`);
    }

    alert("Saved successfully!");
  };

  const handleEditDoc = (doc) => {
    setDraft(doc.content);
    setEditingDocId(doc.id);
    pushActivity(`Editing ${doc.title}`);
  };

  const handleDeleteDoc = (id) => {
    setDocs((prev) => prev.filter((doc) => doc.id !== id));
    if (editingDocId === id) {
      setEditingDocId(null);
      setDraft("<p>Welcome to ForestFlow.</p>");
    }
    pushActivity("Deleted a file");
  };

  const handleNewFile = () => {
    setDraft("<p></p>");
    setEditingDocId(null);
    pushActivity("Started a new file");
  };

  const updateActivity = (id, text) => {
    setActivity((prev) => prev.map((item) => (item.id === id ? { ...item, text } : item)));
  };

  const deleteActivity = (id) => {
    setActivity((prev) => prev.filter((item) => item.id !== id));
  };

  const clearActivity = () => {
    setActivity([]);
  };

  const wordCount = useMemo(() => {
    const text = draft.replace(/<[^>]*>/g, " ").trim();
    return text ? text.split(/\s+/).length : 0;
  }, [draft]);

  const charCount = useMemo(() => {
    const text = draft.replace(/<[^>]*>/g, "");
    return text.length;
  }, [draft]);

  return (
    <div className={`app ${focused ? "focus-mode" : ""}`} style={{ background: themeColors.bg, color: themeColors.text }}>
      <div className="forest-bg">
        <div className="fireflies" />
        <div className="trees" />
      </div>

      <Navbar
        roomName={roomName}
        themeColors={themeColors}
        onSave={handleSave}
        onShare={() => navigator.clipboard.writeText(window.location.href)}
        onFocus={() => setFocused((p) => !p)}
        focused={focused}
        onExitFocus={() => setFocused(false)}
        onToggleActivity={() => setActivityOpen((p) => !p)}
      />

      <div className="toolbar-row">
        <ThemeSwitcher theme={theme} setTheme={handleThemeChange} themes={themes} />
        <UsersBar users={users} typingUsers={typing ? ["You"] : []} connected={connected} />
        <button className="components-btn" onClick={() => setPaletteOpen(true)}>
          Components
        </button>
      </div>

      <div className={`main-grid ${focused ? "focused-grid" : ""}`}>
        <div className="editor-and-saved">
          <Editor
            content={draft}
            setContent={handleChange}
            themeColors={themeColors}
            wordCount={wordCount}
            charCount={charCount}
            onTyping={() => setTyping(true)}
            fontFamily={fontFamily}
            setFontFamily={setFontFamily}
            fontSize={fontSize}
            setFontSize={setFontSize}
            notify={pushActivity}
          />

          <div className="saved-content-panel">
            <div className="saved-content-head">
              <h3>Saved Files</h3>
              <button className="tool-btn" onClick={handleNewFile}>
                New File
              </button>
            </div>

            <div className="file-list">
              {docs.length > 0 ? (
                docs.map((doc) => (
                  <div key={doc.id} className="file-card">
                    <div className="file-card-top">
                      <div>
                        <div className="file-title">{doc.title}</div>
                        <div className="file-meta">Saved: {new Date(doc.updatedAt).toLocaleString()}</div>
                      </div>
                      <div className="file-actions">
                        <button className="tool-btn" onClick={() => handleEditDoc(doc)}>
                          Edit
                        </button>
                        <button className="tool-btn" onClick={() => handleDeleteDoc(doc.id)}>
                          Delete
                        </button>
                      </div>
                    </div>
                    <div className="file-preview" dangerouslySetInnerHTML={{ __html: doc.content }} />
                  </div>
                ))
              ) : (
                <div className="activity-item">No saved files yet.</div>
              )}
            </div>
          </div>
        </div>

        {activityOpen && (
          <ActivityFeed
            items={activity}
            onEdit={updateActivity}
            onDelete={deleteActivity}
            onClear={clearActivity}
          />
        )}
      </div>

      <CommandPalette
        open={paletteOpen}
        setOpen={setPaletteOpen}
        onAction={(action) => {
          setPaletteOpen(false);
          if (action === "focus") setFocused((p) => !p);
          if (action === "new") handleNewFile();
          if (action === "save") handleSave();
        }}
      />
    </div>
  );
}