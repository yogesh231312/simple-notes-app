import { useEffect, useState } from "react";
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

function App() {
  const [note, setNote] = useState("");
  const [notes, setNotes] = useState([]);

  // Backend se notes lana
  const getNotes = async () => {
    try {
      const response = await axios.get(
        `${API_URL}/api/notes`
      );

      setNotes(response.data);
    } catch (error) {
      console.log("Error fetching notes:", error);
    }
  };

  // Page load hote hi notes lana
  useEffect(() => {
    getNotes();
  }, []);

  // Note add karna
  const addNote = async () => {
    if (note.trim() === "") return;

    try {
      const response = await axios.post(
        `${API_URL}/api/notes`,
        {
          text: note,
        }
      );

      setNotes([...notes, response.data]);
      setNote("");
    } catch (error) {
      console.log("Error adding note:", error);
    }
  };

  // Note delete karna
  const deleteNote = async (id) => {
    try {
      await axios.delete(
        `${API_URL}/api/notes/${id}`
      );

      setNotes(
        notes.filter((item) => item._id !== id)
      );
    } catch (error) {
      console.log("Error deleting note:", error);
    }
  };

  return (
    <div>
      <h1>📝 Simple Notes App</h1>

      <input
        type="text"
        placeholder="Write your note..."
        value={note}
        onChange={(e) => setNote(e.target.value)}
      />

      <button onClick={addNote}>
        Add Note
      </button>

      <h2>My Notes</h2>

      {notes.map((item) => (
        <div key={item._id}>
          <p>{item.text}</p>

          <button
            onClick={() => deleteNote(item._id)}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default App;