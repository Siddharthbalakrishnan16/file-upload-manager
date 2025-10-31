import React, { useState } from 'react';

const dummyUsers = ['alice@example.com', 'bob@example.com', 'carol@example.com'];

function ManageAccess({ file }) {
  const [sharedWith, setSharedWith] = useState(file.sharedWith || []);

  const toggleAccess = user => {
    setSharedWith(prev =>
      prev.includes(user) ? prev.filter(u => u !== user) : [...prev, user]
    );
  };

  return (
    <div className="access-modal">
      <h3>Manage Access for {file.name}</h3>
      {dummyUsers.map(user => (
        <div key={user}>
          <label>
            <input
              type="checkbox"
              checked={sharedWith.includes(user)}
              onChange={() => toggleAccess(user)}
            />
            {user}
          </label>
        </div>
      ))}
      <p>Shared with: {sharedWith.length} users</p>
    </div>
  );
}

export default ManageAccess;
