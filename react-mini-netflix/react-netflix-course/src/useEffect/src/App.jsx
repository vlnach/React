import { useState, useEffect, useRef } from "react";
import Filter from "leo-profanity";
import "./App.css";

export default function App() {
  const [username, setUsername] = useState("");
  const inputRef = useRef(null);

  const clearField = () => {
    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  useEffect(() => {
    Filter.loadDictionary(); // Load default dictionary
    // Filter.add(["some", "custom", "bad", "words"]); // Optionally add custom words
  }, []);

  useEffect(() => {
    if (Filter.check(username)) {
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
