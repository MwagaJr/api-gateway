import React, { useEffect, useState } from "react";
import { loadCollections } from "../api/gateway";

const CollectionsSidebar = ({ onSelect, refreshKey }) => {
  const [collections, setCollections] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadCollections()
      .then((data) => {
        setCollections(data);
        setError(null);
      })
      .catch(() => setError("Could not load collections. Is the backend running?"));
  }, [refreshKey]);

  return (
    <div className="sidebar">
      <h2>Collections</h2>

      {error && <p className="sidebar-note">{error}</p>}

      {!error && collections.length === 0 && (
        <p className="sidebar-note">No saved requests yet. Use “Save” to add one.</p>
      )}

      {collections.map((item) => (
        <div
          key={item.id}
          className="collection-item"
          onClick={() => onSelect(item)}
        >
          <strong>{item.name}</strong>
          <br />
          <small>
            {item.method} {item.url}
          </small>
        </div>
      ))}
    </div>
  );
};

export default CollectionsSidebar;
