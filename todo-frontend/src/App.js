import React, { useEffect, useState } from "react";
import axios from "axios";

const styles = {
  appContainer: {
    minHeight: "100vh",
    backgroundColor: "#0b0f19", // Deep space dark background
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
    padding: "40px 20px",
    boxSizing: "border-box",
    fontFamily: "'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
  },
  portalWindow: {
    backgroundColor: "#111827", // Sleek dark gray panel
    width: "100%",
    maxWidth: "900px", // INCREASED SIZE: Changed from 460px to 900px for a true portal feel
    borderRadius: "20px",
    boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5), 0 0 40px rgba(99, 102, 241, 0.1)",
    padding: "40px",
    boxSizing: "border-box",
    border: "1px solid #1f2937",
  },
  headerSection: {
    textAlign: "center",
    marginBottom: "36px",
    borderBottom: "1px solid #1f2937",
    paddingBottom: "24px",
  },
  title: {
    margin: "0 0 6px 0",
    background: "linear-gradient(135deg, #6366f1 0%, #a855f7 50%, #ec4899 100%)", // Rich neon gradient
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    fontSize: "36px",
    fontWeight: "800",
    letterSpacing: "-0.5px",
  },
  subtitle: {
    margin: "0",
    color: "#9ca3af",
    fontSize: "15px",
    fontWeight: "500",
  },
  inputGroup: {
    display: "flex",
    gap: "14px",
    marginBottom: "32px",
  },
  input: {
    flex: 1,
    padding: "16px 20px",
    fontSize: "16px",
    backgroundColor: "#1f2937",
    border: "2px solid #374151",
    borderRadius: "14px",
    color: "#ffffff",
    outline: "none",
    transition: "all 0.2s ease",
  },
  button: {
    padding: "16px 36px",
    background: "linear-gradient(135deg, #6366f1, #4f46e5)",
    color: "#ffffff",
    border: "none",
    borderRadius: "14px",
    fontSize: "16px",
    fontWeight: "600",
    cursor: "pointer",
    boxShadow: "0 4px 14px rgba(79, 70, 229, 0.4)",
    transition: "all 0.2s ease",
  },
  sectionTitle: {
    color: "#f3f4f6",
    fontSize: "18px",
    fontWeight: "600",
    marginBottom: "16px",
  },
  taskList: {
    listStyleType: "none",
    padding: 0,
    margin: 0,
    display: "grid", // Grid distribution for wide portal layout
    gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", 
    gap: "16px",
  },
  taskItem: {
    display: "flex",
    alignItems: "center",
    padding: "18px 22px",
    backgroundColor: "#1f2937",
    borderRadius: "14px",
    color: "#e5e7eb",
    fontSize: "16px",
    fontWeight: "500",
    border: "1px solid #374151",
    boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
    transition: "transform 0.2s ease",
  },
  bulletPoint: {
    width: "10px",
    height: "10px",
    backgroundColor: "#a855f7",
    borderRadius: "50%",
    marginRight: "14px",
    flexShrink: 0,
    boxShadow: "0 0 10px #a855f7",
  },
  emptyState: {
    gridColumn: "1 / -1",
    textAlign: "center",
    color: "#6b7280",
    padding: "40px 0",
    fontSize: "15px",
  }
};

function App() {
  const [tasks, setTasks] = useState([]);
  const [text, setText] = useState("");
  const [isFocused, setIsFocused] = useState(false);

  // Fetch tasks on launch
  useEffect(() => {
    axios.get("http://localhost:5000/tasks")
      .then(res => setTasks(res.data))
      .catch(err => console.error("Error connecting to backend:", err));
  }, []);

  // Add a task
  const addTask = () => {
    if (!text.trim()) return alert("Task cannot be empty!");
    
    axios.post("http://localhost:5000/add", { text })
      .then(res => {
        setTasks([...tasks, res.data]);
        setText(""); 
      })
      .catch(err => console.error("Error creating entry:", err));
  };

  return (
    <div style={styles.appContainer}>
      <div style={styles.portalWindow}>
        
        {/* Header Section */}
        <div style={styles.headerSection}>
          <h1 style={styles.title}>MERN Workspace Portal</h1>
          <p style={styles.subtitle}>Task 2 Internship Management Console</p>
        </div>

        {/* Input Interactive Action Row */}
        <div style={styles.inputGroup}>
          <input 
            type="text"
            placeholder="Type a target system objective..." 
            value={text} 
            onChange={e => setText(e.target.value)} 
            onKeyDown={(e) => e.key === "Enter" && addTask()}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            style={{
              ...styles.input,
              borderColor: isFocused ? "#a855f7" : "#374151",
              boxShadow: isFocused ? "0 0 15px rgba(168, 85, 247, 0.2)" : "none"
            }}
          />
          <button 
            onClick={addTask} 
            style={styles.button}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = "translateY(-2px)";
              e.currentTarget.style.boxShadow = "0 6px 20px rgba(79, 70, 229, 0.6)";
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = "none";
              e.currentTarget.style.boxShadow = "0 4px 14px rgba(79, 70, 229, 0.4)";
            }}
          >
            Create Task
          </button>
        </div>

        {/* Dynamic Workspace Tasks Container */}
        <h2 style={styles.sectionTitle}>Active Database Records</h2>
        <ul style={styles.taskList}>
          {tasks.map((t) => (
            <li 
              key={t._id} 
              style={styles.taskItem}
              onMouseOver={(e) => e.currentTarget.style.transform = "translateY(-2px)"}
              onMouseOut={(e) => e.currentTarget.style.transform = "none"}
            >
              <span style={styles.bulletPoint}></span>
              <span style={{ flex: 1, wordBreak: "break-word" }}>{t.text}</span>
            </li>
          ))}

          {tasks.length === 0 && (
            <div style={styles.emptyState}>
              No active data arrays found. Add an item above to create a MongoDB document wrapper.
            </div>
          )}
        </ul>

      </div>
    </div>
  );
}

export default App;