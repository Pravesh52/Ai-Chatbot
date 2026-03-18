import { useState, useRef, useEffect } from "react";
import "./App.css";

function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef(null);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMsg = { sender: "user", text: input };
    setMessages((prev) => [...prev, userMsg]);

    setInput("");
    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message: input }),
      });

      const data = await res.json();

      const botMsg = { sender: "bot", text: data.reply };
      setMessages((prev) => [...prev, botMsg]);

    } catch (err) {
      console.log(err);
    }

    setLoading(false);
  };

  // ENTER key support
  const handleKey = (e) => {
    if (e.key === "Enter") sendMessage();
  };

  // COPY function
  const copyText = (text) => {
    navigator.clipboard.writeText(text);
    alert("Copied!");
  };

  // EDIT function
  const editMessage = (index) => {
    const newText = prompt("Edit your message:");
    if (!newText) return;

    const updated = [...messages];
    updated[index].text = newText;
    setMessages(updated);
  };

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  return (
    <div className="app">
      <h2>AI Chatbot</h2>

      <div className="chat-container">
        {messages.map((msg, index) => (
          <div key={index} className={`message ${msg.sender}`}>
            
            <div>{msg.text}</div>

            {msg.sender === "user" && (
              <button onClick={() => editMessage(index)}>Edit</button>
            )}

            {msg.sender === "bot" && (
              <button onClick={() => copyText(msg.text)}>Copy</button>
            )}
          </div>
        ))}

        {loading && <div className="thinking">Thinking...</div>}

        <div ref={chatEndRef}></div>
      </div>

      <div className="input-box">
        <input
          type="text"
          placeholder="Type your message..."
          value={input}
          onKeyDown={handleKey}
          onChange={(e) => setInput(e.target.value)}
        />
        <button onClick={sendMessage}>Send</button>
      </div>
    </div>
  );
}

export default App;