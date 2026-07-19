import React, { useState } from "react";
import Header from "./Header";
import Note from "./Note";
import CreateNotes from "./CreateNotes";

function App() {
    const [notes, createNotes] = useState([]);
    const [darkMode, setDarkMode] = useState(true);

    function addNote(newNote) {
        createNotes(oldNotes => {
            return [...oldNotes, { ...newNote, id: crypto.randomUUID() }];
        });
    }

    function removeNote(id) {
        createNotes(oldNotes => {
            return oldNotes.filter(note => note.id !== id);
        });
    }

    function toggleTheme() {
        setDarkMode(prev => !prev);
    }

    return (
        <div data-theme={darkMode ? "dark" : "light"}>
            <Header onToggleTheme={toggleTheme} darkMode={darkMode} />
            <CreateNotes add={addNote} />
            {notes.map((noteContent) => {
                return (
                    <Note
                        key={noteContent.id}
                        id={noteContent.id}
                        heading={noteContent.heading}
                        text={noteContent.text}
                        onDelete={removeNote}
                    />
                );
            })}
        </div>
    );
}

export default App;