import { useState } from "react";
import ApiTester from "../components/ApiTester";
import CollectionsSidebar from "../components/CollectionsSidebar";
import "../App.css";

const Dashboard = () => {
  const [loadedReq, setLoadedReq] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);
  const [history, setHistory] = useState([]);

  return (
    <div className="app-container">
      <CollectionsSidebar onSelect={setLoadedReq} refreshKey={refreshKey} />
      <div className="main">
        {/* key: picking a saved request re-opens the editor pre-filled with it */}
        <ApiTester
          key={loadedReq ? `saved-${loadedReq.id}-${loadedReq.updated_at}` : "new"}
          loadedReq={loadedReq}
          history={history}
          onSent={(entry) => setHistory((h) => [entry, ...h])}
          onSaved={() => setRefreshKey((k) => k + 1)}
        />
      </div>
    </div>
  );
};

export default Dashboard;
