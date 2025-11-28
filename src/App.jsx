import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [notes, setNotes] = useState([]);
  const [input, setInput] = useState("");
  const [editIndex, setEditIndex] = useState(null);

  // Load from LocalStorage
  useEffect(() => {
    const savedNotes = JSON.parse(localStorage.getItem("notes")) || [];
    setNotes(savedNotes);
  }, []);

  // Save to LocalStorage
  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  const addNote = () => {
    if (input.trim() === "") return;

    if (editIndex !== null) {
      const updated = [...notes];
      updated[editIndex] = input;
      setNotes(updated);
      setEditIndex(null);
    } else {
      setNotes([...notes, input]);
    }
    setInput("");
  };

  const deleteNote = (index) => {
    const updated = notes.filter((_, i) => i !== index);
    setNotes(updated);
  };

  const editNote = (index) => {
    setInput(notes[index]);
    setEditIndex(index);
  };

  return (
    <div className="container">
      <h2>Student Notes App</h2>

      <input
        type="text"
        placeholder="Enter note..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <button onClick={addNote}>
        {editIndex !== null ? "Update Note" : "Add Note"}
      </button>

      <ul>
        {notes.map((note, index) => (
          <li key={index}>
            {note}
            <div className="btns">
              <button className="edit" onClick={() => editNote(index)}>
                Edit
              </button>
              <button className="delete" onClick={() => deleteNote(index)}>
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
