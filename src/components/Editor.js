import React from 'react';
import ReactMde from 'react-mde';
import Showdown from 'showdown';

export default function Editor({ currentNote, updateNote, isEditable }) {
  const [selectedTab, setSelectedTab] = React.useState('write');

  const converter = new Showdown.Converter({
    tables: true,
    simplifiedAutoLink: true,
    strikethrough: true,
    tasklists: true
  });

  return (
    <section className={`pane editor ${!isEditable ? 'editor--readonly' : ''}`}>
      <ReactMde
        value={currentNote.body}
        onChange={isEditable ? updateNote : () => {}}
        selectedTab={selectedTab}
        onTabChange={setSelectedTab}
        generateMarkdownPreview={(markdown) =>
          Promise.resolve(converter.makeHtml(markdown))
        }
        minEditorHeight={80}
        heightUnits="vh"
      />
      {!isEditable && (
        <div className="readonly-overlay">
          <span>Viewing from Trash - Not editable</span>
        </div>
      )}
    </section>
  );
};
