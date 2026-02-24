import { useState, useEffect, useRef } from "react";

const INITIAL_TASKS = [
  { id: 1, text: "Morning meds 💊", done: false, energy: "low", urgent: false, highPriority: false },
  { id: 2, text: "Reply to Dr. Kim email", done: false, energy: "med", urgent: true, highPriority: true },
  { id: 3, text: "Grocery run", done: false, energy: "med", urgent: false, highPriority: false },
  { id: 4, text: "Focus session: project deck", done: false, energy: "high", urgent: true, highPriority: true },
  { id: 5, text: "Call insurance company", done: false, energy: "med", urgent: false, highPriority: true },
];

const ENERGY_COLORS = {
  low: "#a8edca",
  med: "#ffd87a",
  high: "#ff8fa3",
};

const ENERGY_LABELS = { low: "Easy", med: "Medium", high: "Hard" };

const MODES = ["tasks", "focus", "brain-dump"];

function Ticker({ text }) {
  return (
    <div style={{
      overflow: "hidden", whiteSpace: "nowrap",
      background: "#1a1a2e", borderBottom: "1px solid #333",
      padding: "6px 0", fontSize: "11px", letterSpacing: "0.12em",
      color: "#666", fontFamily: "'Courier New', monospace"
    }}>
      <span style={{
        display: "inline-block",
        animation: "ticker 18s linear infinite"
      }}>
        {Array(6).fill(text).join("  ·  ")}
      </span>
    </div>
  );
}

function TaskCard({ task, onToggle, onDelete }) {
  const [pressing, setPressing] = useState(false);
  return (
    <div
      style={{
        display: "flex", alignItems: "center", gap: "12px",
        background: task.done ? "rgba(255,255,255,0.03)" : "rgba(255,255,255,0.06)",
        border: `1px solid ${task.done ? "#222" : task.urgent ? "#ff8fa3" : "#2a2a3e"}`,
        borderRadius: "12px", padding: "14px 16px",
        marginBottom: "8px",
        opacity: task.done ? 0.45 : 1,
        transition: "all 0.2s ease",
        transform: pressing ? "scale(0.98)" : "scale(1)",
        cursor: "pointer",
        position: "relative",
        overflow: "hidden",
      }}
      onMouseDown={() => setPressing(true)}
      onMouseUp={() => setPressing(false)}
      onMouseLeave={() => setPressing(false)}
      onClick={() => onToggle(task.id)}
    >
      {/* Energy dot */}
      <div style={{
        width: "10px", height: "10px", borderRadius: "50%", flexShrink: 0,
        background: ENERGY_COLORS[task.energy],
        boxShadow: `0 0 8px ${ENERGY_COLORS[task.energy]}88`
      }} />

      {/* Checkbox */}
      <div style={{
        width: "20px", height: "20px", borderRadius: "6px", flexShrink: 0,
        border: `2px solid ${task.done ? "#3a3" : "#444"}`,
        background: task.done ? "#3a3" : "transparent",
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: "12px", transition: "all 0.15s ease"
      }}>
        {task.done && "✓"}
      </div>

      <span style={{
        flex: 1, fontFamily: "'DM Mono', monospace", fontSize: "14px",
        color: task.done ? "#555" : "#e8e8f0",
        textDecoration: task.done ? "line-through" : "none",
        letterSpacing: "0.02em"
      }}>
        {task.text}
      </span>

      {task.highPriority && !task.done && (
        <span style={{
          fontSize: "10px", fontFamily: "'DM Mono', monospace",
          background: "#f59e0b20", color: "#f59e0b",
          border: "1px solid #f59e0b40", borderRadius: "4px",
          padding: "2px 7px", letterSpacing: "0.1em"
        }}>⚡ HIGH</span>
      )}
      {task.urgent && !task.done && (
        <span style={{
          fontSize: "10px", fontFamily: "'DM Mono', monospace",
          background: "#ff8fa320", color: "#ff8fa3",
          border: "1px solid #ff8fa340", borderRadius: "4px",
          padding: "2px 7px", letterSpacing: "0.1em"
        }}>NOW</span>
      )}

      <button
        onClick={e => { e.stopPropagation(); onDelete(task.id); }}
        style={{
          background: "none", border: "none", color: "#444",
          cursor: "pointer", fontSize: "14px", padding: "0 4px",
          transition: "color 0.1s"
        }}
        onMouseEnter={e => e.target.style.color = "#ff6b6b"}
        onMouseLeave={e => e.target.style.color = "#444"}
      >×</button>
    </div>
  );
}

function TodoList() {
  const [items, setItems] = useState([
    { id: 1, text: "Buy birthday gift for mom", done: false, category: "personal" },
    { id: 2, text: "Read 10 pages of book", done: false, category: "personal" },
    { id: 3, text: "Renew gym membership", done: true, category: "health" },
    { id: 4, text: "Update resume", done: false, category: "work" },
  ]);
  const [input, setInput] = useState("");
  const [category, setCategory] = useState("personal");
  const [filter, setFilter] = useState("all");

  const CATEGORIES = {
    personal: { color: "#a78bfa", label: "Personal" },
    work: { color: "#60a5fa", label: "Work" },
    health: { color: "#34d399", label: "Health" },
    errand: { color: "#fb923c", label: "Errand" },
  };

  const add = () => {
    if (!input.trim()) return;
    setItems(i => [...i, { id: Date.now(), text: input.trim(), done: false, category }]);
    setInput("");
  };

  const toggle = id => setItems(i => i.map(x => x.id === id ? { ...x, done: !x.done } : x));
  const remove = id => setItems(i => i.filter(x => x.id !== id));

  const filtered = filter === "all" ? items : filter === "done" ? items.filter(i => i.done) : items.filter(i => !i.done);
  const grouped = Object.keys(CATEGORIES).reduce((acc, cat) => {
    const catItems = filtered.filter(i => i.category === cat);
    if (catItems.length) acc[cat] = catItems;
    return acc;
  }, {});

  return (
    <div>
      <div style={{ fontSize: "11px", letterSpacing: "0.15em", color: "#666", marginBottom: "16px", fontFamily: "'DM Mono', monospace" }}>
        ☑ SIMPLE TO-DO — no pressure, just capture
      </div>

      {/* Add item */}
      <div style={{
        background: "rgba(255,255,255,0.04)", border: "1px solid #2a2a3e",
        borderRadius: "14px", padding: "14px", marginBottom: "20px"
      }}>
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === "Enter" && add()}
          placeholder="+ jot something down..."
          style={{
            width: "100%", background: "none", border: "none", outline: "none",
            color: "#d8d8f0", fontFamily: "'DM Mono', monospace",
            fontSize: "14px", letterSpacing: "0.02em", marginBottom: "12px"
          }}
        />
        <div style={{ display: "flex", gap: "6px", alignItems: "center", flexWrap: "wrap" }}>
          {Object.entries(CATEGORIES).map(([key, val]) => (
            <button key={key} onClick={() => setCategory(key)} style={{
              padding: "3px 10px", borderRadius: "6px", border: "none", cursor: "pointer",
              background: category === key ? val.color + "33" : "transparent",
              color: category === key ? val.color : "#555",
              fontFamily: "'DM Mono', monospace", fontSize: "10px", letterSpacing: "0.08em",
              outline: category === key ? `1px solid ${val.color}55` : "none"
            }}>{val.label}</button>
          ))}
          <button onClick={add} style={{
            marginLeft: "auto", padding: "4px 14px", borderRadius: "6px",
            background: "#7c6af7", border: "none", color: "#fff",
            fontFamily: "'DM Mono', monospace", fontSize: "10px",
            letterSpacing: "0.1em", cursor: "pointer"
          }}>ADD</button>
        </div>
      </div>

      {/* Filter pills */}
      <div style={{ display: "flex", gap: "8px", marginBottom: "16px" }}>
        {["all", "pending", "done"].map(f => (
          <button key={f} onClick={() => setFilter(f)} style={{
            padding: "4px 12px", borderRadius: "20px", border: "none", cursor: "pointer",
            background: filter === f ? "#7c6af733" : "transparent",
            color: filter === f ? "#a78bfa" : "#555",
            fontFamily: "'DM Mono', monospace", fontSize: "10px", letterSpacing: "0.1em",
            outline: filter === f ? "1px solid #7c6af755" : "none"
          }}>{f.toUpperCase()}</button>
        ))}
        <span style={{ marginLeft: "auto", fontSize: "10px", color: "#444", fontFamily: "'DM Mono', monospace", alignSelf: "center" }}>
          {items.filter(i => i.done).length}/{items.length} done
        </span>
      </div>

      {/* Grouped list */}
      {Object.entries(grouped).map(([cat, catItems]) => (
        <div key={cat} style={{ marginBottom: "20px" }}>
          <div style={{
            fontSize: "10px", letterSpacing: "0.15em", marginBottom: "8px",
            color: CATEGORIES[cat].color + "99",
            display: "flex", alignItems: "center", gap: "8px"
          }}>
            <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: CATEGORIES[cat].color, display: "inline-block" }} />
            {CATEGORIES[cat].label.toUpperCase()}
            <div style={{ flex: 1, height: "1px", background: `linear-gradient(to right, ${CATEGORIES[cat].color}22, transparent)` }} />
          </div>
          {catItems.map(item => (
            <div key={item.id} onClick={() => toggle(item.id)} style={{
              display: "flex", alignItems: "center", gap: "10px",
              padding: "10px 14px", marginBottom: "6px",
              background: item.done ? "rgba(255,255,255,0.02)" : "rgba(255,255,255,0.05)",
              border: `1px solid ${item.done ? "#1e1e2e" : "#2a2a3e"}`,
              borderRadius: "10px", cursor: "pointer",
              opacity: item.done ? 0.4 : 1, transition: "all 0.15s"
            }}>
              <div style={{
                width: "16px", height: "16px", borderRadius: "4px", flexShrink: 0,
                border: `2px solid ${item.done ? CATEGORIES[item.category].color : "#444"}`,
                background: item.done ? CATEGORIES[item.category].color + "44" : "transparent",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "10px", color: CATEGORIES[item.category].color, transition: "all 0.15s"
              }}>
                {item.done && "✓"}
              </div>
              <span style={{
                flex: 1, fontFamily: "'DM Mono', monospace", fontSize: "13px",
                color: item.done ? "#555" : "#d8d8f0",
                textDecoration: item.done ? "line-through" : "none", letterSpacing: "0.02em"
              }}>{item.text}</span>
              <button onClick={e => { e.stopPropagation(); remove(item.id); }} style={{
                background: "none", border: "none", color: "#444", cursor: "pointer",
                fontSize: "13px", padding: "0 2px", transition: "color 0.1s"
              }}
                onMouseEnter={e => e.target.style.color = "#ff6b6b"}
                onMouseLeave={e => e.target.style.color = "#444"}
              >×</button>
            </div>
          ))}
        </div>
      ))}

      {filtered.length === 0 && (
        <div style={{ textAlign: "center", color: "#444", padding: "32px 0", fontSize: "13px", fontFamily: "'DM Mono', monospace" }}>
          <div style={{ fontSize: "28px", marginBottom: "10px" }}>🗒</div>
          Nothing here yet.
        </div>
      )}
    </div>
  );
}

function FocusMode({ onExit }) {
  const [seconds, setSeconds] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  const [phase, setPhase] = useState("focus"); // focus | break
  const intervalRef = useRef(null);

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => {
        setSeconds(s => {
          if (s <= 1) {
            setRunning(false);
            setPhase(p => p === "focus" ? "break" : "focus");
            return p => p === "focus" ? 5 * 60 : 25 * 60;
          }
          return s - 1;
        });
      }, 1000);
    }
    return () => clearInterval(intervalRef.current);
  }, [running]);

  const mins = String(Math.floor(seconds / 60)).padStart(2, "0");
  const secs = String(seconds % 60).padStart(2, "0");
  const pct = phase === "focus" ? 1 - seconds / (25 * 60) : 1 - seconds / (5 * 60);

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: "40px 20px" }}>
      <div style={{ fontSize: "11px", letterSpacing: "0.2em", color: "#666", marginBottom: "32px", fontFamily: "'DM Mono', monospace" }}>
        {phase === "focus" ? "🔴 FOCUS SESSION" : "🟢 BREAK TIME"}
      </div>

      {/* Ring */}
      <div style={{ position: "relative", width: "200px", height: "200px", marginBottom: "32px" }}>
        <svg width="200" height="200" style={{ transform: "rotate(-90deg)" }}>
          <circle cx="100" cy="100" r="88" fill="none" stroke="#1e1e2e" strokeWidth="8" />
          <circle
            cx="100" cy="100" r="88" fill="none"
            stroke={phase === "focus" ? "#ff8fa3" : "#a8edca"} strokeWidth="8"
            strokeDasharray={`${2 * Math.PI * 88}`}
            strokeDashoffset={`${2 * Math.PI * 88 * (1 - pct)}`}
            strokeLinecap="round"
            style={{ transition: "stroke-dashoffset 1s linear, stroke 0.5s" }}
          />
        </svg>
        <div style={{
          position: "absolute", inset: 0, display: "flex",
          flexDirection: "column", alignItems: "center", justifyContent: "center"
        }}>
          <div style={{
            fontFamily: "'DM Mono', monospace", fontSize: "44px",
            color: "#e8e8f0", letterSpacing: "-0.02em", fontWeight: "bold"
          }}>
            {mins}:{secs}
          </div>
        </div>
      </div>

      <div style={{ display: "flex", gap: "12px" }}>
        <button
          onClick={() => setRunning(r => !r)}
          style={{
            padding: "12px 28px", borderRadius: "10px",
            background: running ? "#2a2a3e" : (phase === "focus" ? "#ff8fa3" : "#a8edca"),
            color: running ? "#888" : "#1a1a2e",
            border: "none", cursor: "pointer",
            fontFamily: "'DM Mono', monospace", fontSize: "13px", fontWeight: "bold",
            letterSpacing: "0.08em", transition: "all 0.15s"
          }}
        >
          {running ? "⏸ PAUSE" : "▶ START"}
        </button>
        <button
          onClick={() => { setSeconds(25 * 60); setRunning(false); setPhase("focus"); }}
          style={{
            padding: "12px 20px", borderRadius: "10px",
            background: "transparent", color: "#555",
            border: "1px solid #333", cursor: "pointer",
            fontFamily: "'DM Mono', monospace", fontSize: "13px",
          }}
        >↺</button>
      </div>

      <button onClick={onExit} style={{
        marginTop: "28px", background: "none", border: "none",
        color: "#444", cursor: "pointer", fontSize: "12px",
        fontFamily: "'DM Mono', monospace", letterSpacing: "0.1em"
      }}>← BACK TO TASKS</button>
    </div>
  );
}

function BrainDump() {
  const [text, setText] = useState("");
  const [saved, setSaved] = useState([]);

  const dump = () => {
    if (!text.trim()) return;
    setSaved(s => [{ id: Date.now(), text: text.trim(), ts: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) }, ...s]);
    setText("");
  };

  return (
    <div style={{ padding: "0 4px" }}>
      <div style={{ fontSize: "11px", letterSpacing: "0.15em", color: "#666", marginBottom: "16px", fontFamily: "'DM Mono', monospace" }}>
        💭 DUMP IT — don't organize, just write
      </div>
      <textarea
        value={text}
        onChange={e => setText(e.target.value)}
        onKeyDown={e => { if (e.key === "Enter" && e.metaKey) dump(); }}
        placeholder="what's swirling in your brain right now..."
        style={{
          width: "100%", minHeight: "120px", background: "rgba(255,255,255,0.04)",
          border: "1px solid #2a2a3e", borderRadius: "12px",
          color: "#d8d8f0", fontFamily: "'DM Mono', monospace", fontSize: "14px",
          padding: "14px", resize: "vertical", outline: "none",
          lineHeight: "1.6", letterSpacing: "0.02em", boxSizing: "border-box"
        }}
      />
      <button onClick={dump} style={{
        marginTop: "10px", padding: "10px 22px", borderRadius: "8px",
        background: "#7c6af7", border: "none", color: "#fff",
        fontFamily: "'DM Mono', monospace", fontSize: "12px",
        letterSpacing: "0.1em", cursor: "pointer"
      }}>
        CAPTURE ⌘↵
      </button>

      <div style={{ marginTop: "24px" }}>
        {saved.map(item => (
          <div key={item.id} style={{
            padding: "12px 14px", marginBottom: "8px",
            background: "rgba(124,106,247,0.08)", border: "1px solid #2a2a4e",
            borderRadius: "10px", fontFamily: "'DM Mono', monospace",
            fontSize: "13px", color: "#aaa", lineHeight: "1.5",
            display: "flex", gap: "12px"
          }}>
            <span style={{ color: "#555", flexShrink: 0 }}>{item.ts}</span>
            <span style={{ color: "#ccc" }}>{item.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function App() {
  const [tasks, setTasks] = useState(INITIAL_TASKS);
  const [mode, setMode] = useState("tasks");
  const [newTask, setNewTask] = useState("");
  const [newEnergy, setNewEnergy] = useState("med");
  const [newUrgent, setNewUrgent] = useState(false);
  const [newHighPriority, setNewHighPriority] = useState(false);
  const [greeting, setGreeting] = useState("");

  useEffect(() => {
    const h = new Date().getHours();
    if (h < 12) setGreeting("Good morning");
    else if (h < 17) setGreeting("Good afternoon");
    else setGreeting("Good evening");
  }, []);

  const addTask = () => {
    if (!newTask.trim()) return;
    setTasks(t => [...t, {
      id: Date.now(), text: newTask.trim(),
      done: false, energy: newEnergy, urgent: newUrgent, highPriority: newHighPriority
    }]);
    setNewTask("");
    setNewUrgent(false);
    setNewHighPriority(false);
  };

  const toggleTask = id => setTasks(t => t.map(x => x.id === id ? { ...x, done: !x.done } : x));
  const deleteTask = id => setTasks(t => t.filter(x => x.id !== id));

  const pending = tasks.filter(t => !t.done);
  const done = tasks.filter(t => t.done);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Syne:wght@700;800&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #0f0f1a; }
        @keyframes ticker { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        @keyframes fadeSlide { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #333; border-radius: 4px; }
      `}</style>

      <div style={{
        minHeight: "100vh", background: "#0f0f1a",
        fontFamily: "'DM Mono', monospace",
        display: "flex", flexDirection: "column",
        maxWidth: "480px", margin: "0 auto",
      }}>
        <Ticker text="stay focused · one thing at a time · you've got this · breathe · small steps · you can do it" />

        {/* Header */}
        <div style={{
          padding: "24px 24px 0",
          animation: "fadeSlide 0.5s ease both"
        }}>
          <div style={{ fontSize: "11px", color: "#555", letterSpacing: "0.15em", marginBottom: "4px" }}>
            {greeting.toUpperCase()} — {new Date().toLocaleDateString("en-US", { weekday: "long", month: "short", day: "numeric" }).toUpperCase()}
          </div>
          <h1 style={{
            fontFamily: "'Syne', sans-serif", fontSize: "28px",
            color: "#e8e8f8", fontWeight: 800, letterSpacing: "-0.02em",
            lineHeight: 1.1, marginBottom: "6px"
          }}>
            FOCUS<span style={{ color: "#7c6af7" }}>BRAIN</span>
          </h1>
          <div style={{ display: "flex", gap: "16px", fontSize: "11px", color: "#555", letterSpacing: "0.1em" }}>
            <span>{pending.length} pending</span>
            <span>·</span>
            <span style={{ color: "#3a9" }}>{done.length} done</span>
          </div>
        </div>

        {/* Mode Tabs */}
        <div style={{
          display: "flex", gap: "0", padding: "20px 24px 0",
          borderBottom: "1px solid #1e1e2e"
        }}>
          {[
            { id: "tasks", label: "TASKS" },
            { id: "todo", label: "TO-DO" },
            { id: "focus", label: "FOCUS" },
            { id: "brain-dump", label: "DUMP" },
          ].map(m => (
            <button
              key={m.id}
              onClick={() => setMode(m.id)}
              style={{
                flex: 1, padding: "10px 0", background: "none",
                border: "none", borderBottom: `2px solid ${mode === m.id ? "#7c6af7" : "transparent"}`,
                color: mode === m.id ? "#e8e8f8" : "#555",
                fontFamily: "'DM Mono', monospace", fontSize: "11px",
                letterSpacing: "0.12em", cursor: "pointer",
                transition: "all 0.15s", marginBottom: "-1px"
              }}
            >
              {m.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div style={{ flex: 1, padding: "20px 24px 32px", overflowY: "auto", animation: "fadeSlide 0.3s ease both" }}>

          {mode === "focus" && <FocusMode onExit={() => setMode("tasks")} />}
          {mode === "todo" && <TodoList />}
          {mode === "brain-dump" && <BrainDump />}

          {mode === "tasks" && (
            <>
              {/* Add task */}
              <div style={{
                background: "rgba(255,255,255,0.04)", border: "1px solid #2a2a3e",
                borderRadius: "14px", padding: "14px", marginBottom: "20px"
              }}>
                <input
                  value={newTask}
                  onChange={e => setNewTask(e.target.value)}
                  onKeyDown={e => e.key === "Enter" && addTask()}
                  placeholder="+ add a task..."
                  style={{
                    width: "100%", background: "none", border: "none", outline: "none",
                    color: "#d8d8f0", fontFamily: "'DM Mono', monospace",
                    fontSize: "14px", letterSpacing: "0.02em", marginBottom: "12px"
                  }}
                />
                <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                  {["low", "med", "high"].map(e => (
                    <button key={e} onClick={() => setNewEnergy(e)} style={{
                      padding: "4px 10px", borderRadius: "6px", border: "none",
                      background: newEnergy === e ? ENERGY_COLORS[e] + "44" : "transparent",
                      color: newEnergy === e ? ENERGY_COLORS[e] : "#555",
                      fontFamily: "'DM Mono', monospace", fontSize: "10px",
                      letterSpacing: "0.1em", cursor: "pointer",
                      outline: newEnergy === e ? `1px solid ${ENERGY_COLORS[e]}66` : "none"
                    }}>
                      {ENERGY_LABELS[e]}
                    </button>
                  ))}
                  <button onClick={() => setNewHighPriority(u => !u)} style={{
                    padding: "4px 10px", borderRadius: "6px",
                    border: newHighPriority ? "1px solid #f59e0b60" : "1px solid #333",
                    background: newHighPriority ? "#f59e0b20" : "transparent",
                    color: newHighPriority ? "#f59e0b" : "#555",
                    fontFamily: "'DM Mono', monospace", fontSize: "10px",
                    letterSpacing: "0.1em", cursor: "pointer"
                  }}>⚡ HIGH</button>
                  <button onClick={() => setNewUrgent(u => !u)} style={{
                    marginLeft: "auto", padding: "4px 10px", borderRadius: "6px",
                    border: newUrgent ? "1px solid #ff8fa360" : "1px solid #333",
                    background: newUrgent ? "#ff8fa320" : "transparent",
                    color: newUrgent ? "#ff8fa3" : "#555",
                    fontFamily: "'DM Mono', monospace", fontSize: "10px",
                    letterSpacing: "0.1em", cursor: "pointer"
                  }}>URGENT</button>
                  <button onClick={addTask} style={{
                    padding: "4px 14px", borderRadius: "6px",
                    background: "#7c6af7", border: "none", color: "#fff",
                    fontFamily: "'DM Mono', monospace", fontSize: "10px",
                    letterSpacing: "0.1em", cursor: "pointer"
                  }}>ADD</button>
                </div>
              </div>

              {/* High Priority section */}
              {pending.filter(t => t.highPriority && !t.urgent).length > 0 && (
                <>
                  <div style={{
                    marginBottom: "8px", fontSize: "10px", letterSpacing: "0.15em", marginTop: "12px",
                    color: "#f59e0b88", display: "flex", alignItems: "center", gap: "8px"
                  }}>
                    — HIGH PRIORITY
                    <div style={{ flex: 1, height: "1px", background: "linear-gradient(to right, #f59e0b22, transparent)" }} />
                  </div>
                  {pending.filter(t => t.highPriority && !t.urgent).map(t => (
                    <TaskCard key={t.id} task={t} onToggle={toggleTask} onDelete={deleteTask} />
                  ))}
                </>
              )}

              {/* Urgent first */}
              {pending.filter(t => t.urgent).length > 0 && (
                <div style={{ marginBottom: "4px", fontSize: "10px", color: "#ff8fa388", letterSpacing: "0.15em", marginTop: "4px" }}>
                  — DO FIRST
                </div>
              )}
              {pending.filter(t => t.urgent).map(t => (
                <TaskCard key={t.id} task={t} onToggle={toggleTask} onDelete={deleteTask} />
              ))}

              {pending.filter(t => !t.urgent && !t.highPriority).length > 0 && (
                <div style={{ marginBottom: "4px", fontSize: "10px", color: "#555", letterSpacing: "0.15em", marginTop: "12px" }}>
                  — WHEN READY
                </div>
              )}
              {pending.filter(t => !t.urgent && !t.highPriority).map(t => (
                <TaskCard key={t.id} task={t} onToggle={toggleTask} onDelete={deleteTask} />
              ))}

              {done.length > 0 && (
                <>
                  <div style={{ margin: "20px 0 8px", fontSize: "10px", color: "#3a9", letterSpacing: "0.15em" }}>
                    — COMPLETED {done.length > 0 && `(${done.length})`}
                  </div>
                  {done.map(t => (
                    <TaskCard key={t.id} task={t} onToggle={toggleTask} onDelete={deleteTask} />
                  ))}
                </>
              )}

              {tasks.length === 0 && (
                <div style={{ textAlign: "center", color: "#444", padding: "40px 0", fontSize: "13px" }}>
                  <div style={{ fontSize: "32px", marginBottom: "12px" }}>✨</div>
                  All clear! Add a task above.
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </>
  );
}
