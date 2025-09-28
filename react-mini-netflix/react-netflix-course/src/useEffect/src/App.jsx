import { useState, useEffect } from "react";
import Filter from "leo-profanity";
import "./App.css";

export default function App() {
  const [username, setUsername] = useState("");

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
        />
      </div>
    </>
  );
}
