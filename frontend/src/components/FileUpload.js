import React, { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import ManageAccess from './ManageAccess';

function FileUpload() {
  const [files, setFiles] = useState([]);
  const [selectedFile, setSelectedFile] = useState(null);

  const handleDrop = e => {
    e.preventDefault();
    const droppedFiles = Array.from(e.dataTransfer.files);
    const enriched = droppedFiles.map(file => ({
      id: uuidv4(),
      name: file.name,
      size: file.size,
      type: file.type,
      sharedWith: []
    }));
    setFiles(prev => [...prev, ...enriched]);
  };

  const handleBrowse = e => {
    const selected = Array.from(e.target.files);
    const enriched = selected.map(file => ({
      id: uuidv4(),
      name: file.name,
      size: file.size,
      type: file.type,
      sharedWith: []
    }));
    setFiles(prev => [...prev, ...enriched]);
  };

  const handleAccess = file => {
    setSelectedFile(file);
  };

  return (
    <div>
      <div className="upload-area" onDrop={handleDrop} onDragOver={e => e.preventDefault()}>
        <p>Drag & Drop Files Here</p>
        <input type="file" multiple onChange={handleBrowse} />
      </div>
      <ul>
        {files.map(file => (
          <li key={file.id}>
            {file.name} ({(file.size / 1024).toFixed(1)} KB)
            <button onClick={() => handleAccess(file)}>Manage Access</button>
          </li>
        ))}
      </ul>
      {selectedFile && <ManageAccess file={selectedFile} />}
    </div>
  );
}

export default FileUpload;
