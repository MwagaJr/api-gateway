import React, { useState } from "react";
import Sidebar from "./Sidebar";
import RequestTabs from "./RequestTabs";
import ResponseViewer from "./ResponseViewer";
import { sendRequest, saveRequest } from "../api/gateway";

const emptyRow = () => [{ key: "", value: "" }];

// { a: "1" } -> [{ key: "a", value: "1" }]
const toRows = (obj) => {
  const rows = Object.entries(obj || {}).map(([key, value]) => ({ key, value: String(value) }));
  return rows.length ? rows : emptyRow();
};

// [{ key: "a", value: "1" }] -> { a: "1" }
const toObject = (arr) => {
  const obj = {};
  arr.forEach((i) => i.key && (obj[i.key] = i.value));
  return obj;
};

// loadedReq: a saved request picked in the Collections sidebar (pre-fills the editor)
const ApiTester = ({ loadedReq, history, onSent, onSaved }) => {
  const [method, setMethod] = useState(loadedReq?.method || "GET");
  const [url, setUrl] = useState(loadedReq?.url || "");
  const [headers, setHeaders] = useState(() => toRows(loadedReq?.headers));
  const [params, setParams] = useState(() => toRows(loadedReq?.query_params));
  const [body, setBody] = useState(() => JSON.stringify(loadedReq?.body || {}, null, 2));
  const [response, setResponse] = useState(null);
  const [name, setName] = useState(loadedReq?.name || "");
  const [saveMsg, setSaveMsg] = useState("");

  const parseBody = () => (method === "GET" ? null : JSON.parse(body || "{}"));

  const sendApi = async () => {
    try {
      const payload = {
        method,
        url,
        headers: toObject(headers),
        query_params: toObject(params),
        body: parseBody(),
      };

      const result = await sendRequest(payload);
      setResponse(result);

      onSent && onSent({ method, url });
    } catch (err) {
      setResponse({ error: err.response?.data?.error || err.message });
    }
  };

  const saveApi = async () => {
    if (!name.trim() || !url.trim()) {
      setSaveMsg("Enter a name and a URL first.");
      return;
    }
    try {
      await saveRequest({
        name: name.trim(),
        method,
        url,
        headers: toObject(headers),
        query_params: toObject(params),
        body: parseBody(),
      });
      setSaveMsg("Saved to collections.");
      onSaved && onSaved();
    } catch (err) {
      setSaveMsg(err.response?.data?.message || err.message);
    }
  };

  return (
    <div className="layout">
      <Sidebar history={history || []} />

      <div className="main">
        <div className="request-bar">
          <select value={method} onChange={(e) => setMethod(e.target.value)}>
            <option>GET</option>
            <option>POST</option>
            <option>PUT</option>
            <option>DELETE</option>
          </select>

          <input
            placeholder="https://api.example.com"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
          />

          <button className="btn btn-send" onClick={sendApi}>Send</button>
        </div>

        <div className="save-bar">
          <input
            placeholder="Request name, e.g. Get users"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <button className="btn btn-save" onClick={saveApi}>Save</button>
          {saveMsg && <span className="save-msg">{saveMsg}</span>}
        </div>

        <RequestTabs
          method={method}
          headers={headers} setHeaders={setHeaders}
          params={params} setParams={setParams}
          body={body} setBody={setBody}
        />

        <ResponseViewer response={response} />
      </div>
    </div>
  );
};

export default ApiTester;
