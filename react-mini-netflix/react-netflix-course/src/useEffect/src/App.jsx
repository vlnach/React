import { useState, useEffect, useRef } from "react";
import Filter from "leo-profanity";
import "./App.css";

function normalizeUsername(username) {
  return username
    .toLowerCase()
    .replace(/[0-9]/g, "")
    .replace(/[^a-zа-яё]/gi, " ");
}

export default function App() {
  const [username, setUsername] = useState("");
  const inputRef = useRef(null);

  const clearField = () => {
    if (inputRef.current) {
      inputRef.current.value = "";
      setUsername("");
    }
  };

  useEffect(() => {
    Filter.loadDictionary(); // Load default dictionary
    // Filter.add(["some", "custom", "bad", "words"]); // Optionally add custom words
  }, []);

  useEffect(() => {
    if (!username) return;

    const normalized = normalizeUsername(username);
    const badWords = Filter.list();
    const foundBadWords = badWords.filter((word) => normalized.includes(word));

    if (foundBadWords.length > 0) {
      console.warn("⚠️ Bad word detected:", username);
    }
  }, [username]);

  return (
    <>
      <div>
        <h1>Choose your username: {username}</h1>
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          ref={inputRef}
        />
        <button onClick={clearField}>Clear</button>
      </div>
    </>
  );
}
