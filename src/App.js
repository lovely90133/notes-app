import React from 'react';
import Sidebar from './components/Sidebar';
import Editor from './components/Editor';
import { data } from './data';
import Split from 'react-split';
import {nanoid} from 'nanoid';

export default function App() {
  const [notes, setNotes] = React.useState(
    () => JSON.parse(localStorage.getItem('notes')) || []
  );
  const [trashNotes, setTrashNotes] = React.useState(
    () => JSON.parse(localStorage.getItem('trashNotes')) || []
  );
  const [currentView, setCurrentView] = React.useState(
    () => localStorage.getItem('currentView') || 'notes'
  );
  const [currentNoteId, setCurrentNoteId] = React.useState(
    (notes[0] && notes[0].id) || ''
  );
  
  function createNewNote() {
    const newNote = {
      id: nanoid(),
      body: "# Type your markdown note's title here"
    };
    setNotes(prevNotes => [newNote, ...prevNotes]);
    setCurrentNoteId(newNote.id);
    setCurrentView('notes');
  }
  
  function updateNote(text) {
    if (currentView === 'trash') return;
    setNotes(oldNotes => oldNotes.map(oldNote => {
      return oldNote.id === currentNoteId
        ? { ...oldNote, body: text }
        : oldNote;
    }));
    setNotes(oldNotes => [
      oldNotes.find(note => note.id === currentNoteId),
      ...oldNotes.filter(note => note.id !== currentNoteId)
    ]);
  }

  function moveToTrash(event, noteId) {
    event.stopPropagation();
    setNotes(oldNotes => {
      const noteToTrash = oldNotes.find(note => note.id === noteId);
      if (noteToTrash) {
        setTrashNotes(prevTrash => [noteToTrash, ...prevTrash]);
      }
      const remainingNotes = oldNotes.filter(note => note.id !== noteId);
      if (noteId === currentNoteId) {
        if (remainingNotes.length > 0) {
          setCurrentNoteId(remainingNotes[0].id);
        } else {
          setCurrentNoteId('');
        }
      }
      return remainingNotes;
    });
  }
  
  function restoreNote(event, noteId) {
    event.stopPropagation();
    setTrashNotes(oldTrash => {
      const noteToRestore = oldTrash.find(note => note.id === noteId);
      if (noteToRestore) {
        setNotes(prevNotes => [noteToRestore, ...prevNotes]);
      }
      const remainingNotes = oldTrash.filter(note => note.id !== noteId);
      if (noteId === currentNoteId && currentView === 'trash') {
        if (remainingNotes.length > 0) {
          setCurrentNoteId(remainingNotes[0].id);
        } else {
          setCurrentNoteId('');
        }
      }
      return remainingNotes;
    });
  }

  function deleteNotePermanently(event, noteId) {
    event.stopPropagation();
    setTrashNotes(oldTrash => {
      const remainingNotes = oldTrash.filter(note => note.id !== noteId);
      if (noteId === currentNoteId && currentView === 'trash') {
        if (remainingNotes.length > 0) {
          setCurrentNoteId(remainingNotes[0].id);
        } else {
          setCurrentNoteId('');
        }
      }
      return remainingNotes;
    });
  }
  
  function findCurrentNote() {
    const currentList = currentView === 'notes' ? notes : trashNotes;
    return currentList.find(note => note.id === currentNoteId) || currentList[0];
  }

  function handleViewChange(view) {
    setCurrentView(view);
    const targetList = view === 'notes' ? notes : trashNotes;
    if (targetList.length > 0) {
      setCurrentNoteId(targetList[0].id);
    }
  }

  React.useEffect(() => {
    localStorage.setItem('notes', JSON.stringify(notes));
  }, [notes]);

  React.useEffect(() => {
    localStorage.setItem('trashNotes', JSON.stringify(trashNotes));
  }, [trashNotes]);

  React.useEffect(() => {
    localStorage.setItem('currentView', currentView);
  }, [currentView]);

  const currentList = currentView === 'notes' ? notes : trashNotes;
  
  return (
    <main>
    {
      currentList.length > 0 
      ?
      <Split 
        sizes={[30, 70]} 
        direction="horizontal" 
        className="split"
      >
        <Sidebar
          notes={currentList}
          currentNote={findCurrentNote()}
          currentView={currentView}
          setCurrentNoteId={setCurrentNoteId}
          newNote={createNewNote}
          moveToTrash={moveToTrash}
          restoreNote={restoreNote}
          deleteNotePermanently={deleteNotePermanently}
          handleViewChange={handleViewChange}
        />
        {
          currentNoteId && 
          currentList.length > 0 &&
          <Editor 
            currentNote={findCurrentNote()} 
            updateNote={updateNote}
            isEditable={currentView === 'notes'}
          />
        }
      </Split>
      :
      <div className="no-notes">
        <h1>{currentView === 'notes' ? 'You have no notes' : 'Trash is empty'}</h1>
        {currentView === 'notes' && (
          <button 
            className="first-note" 
            onClick={createNewNote}
          >
            Create one now
          </button>
        )}
        {currentView === 'trash' && (
          <button 
            className="first-note" 
            onClick={() => handleViewChange('notes')}
          >
            Go to Notes
          </button>
        )}
      </div>
    }
    </main>
  );
};
