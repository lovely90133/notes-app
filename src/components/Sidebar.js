import React from 'react';

export default function Sidebar(props) {
  const noteElements = props.notes.map((note, index) => (
    <div key={note.id}>
      <div
        className={`title ${
          note.id === props.currentNote.id ? "selected-note" : ""
        }`}
        onClick={() => props.setCurrentNoteId(note.id)}
      >
        <h4 className="text-snippet">{note.body.split('\n')[0]}</h4>
        {props.currentView === 'notes' && (
          <button 
            className="delete-btn" 
            onClick={(e) => props.moveToTrash(e, note.id)}
            title="Move to Trash"
          >
            <i className="gg-trash trash-icon"></i>
          </button>
        )}
        {props.currentView === 'trash' && (
          <div className="trash-buttons">
            <button 
              className="restore-btn" 
              onClick={(e) => props.restoreNote(e, note.id)}
              title="Restore"
            >
              <i className="gg-undo"></i>
            </button>
            <button 
              className="delete-btn delete-permanent-btn" 
              onClick={(e) => props.deleteNotePermanently(e, note.id)}
              title="Delete Permanently"
            >
              <i className="gg-trash trash-icon"></i>
            </button>
          </div>
        )}
      </div>
    </div>
  ));

  return (
    <section className="pane sidebar">
      <div className="sidebar--header">
        <h3>Notes</h3>
        <button 
          className={`view-btn ${props.currentView === 'notes' ? 'active' : ''}`}
          onClick={() => props.handleViewChange('notes')}
        >
          All Notes
        </button>
        <button 
          className={`view-btn ${props.currentView === 'trash' ? 'active' : ''}`}
          onClick={() => props.handleViewChange('trash')}
        >
          Trash
        </button>
        {props.currentView === 'notes' && (
          <button className="new-note" onClick={props.newNote}>+</button>
        )}
      </div>
      {noteElements}
    </section>
  );
};
