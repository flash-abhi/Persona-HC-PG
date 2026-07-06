import { useState } from "react";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import ChatWindow from "./components/ChatWindow";
import ChatInput from "./components/ChatInput";
import api from "./services/api";

function App() {
  const [selectedPersona, setSelectedPersona] = useState("hitesh");

  const [messages, setMessages] = useState([]);

  const [loading, setLoading] = useState(false);

  const handlePersonaChange = (persona) => {
    setSelectedPersona(persona);

    // Clear previous chat when switching persona
    setMessages([]);
  };
const handleSendMessage = async (text) => {

  if (!text.trim()) return;

  const userMessage = {
    role: "user",
    content: text,
  };

  const updatedMessages = [
    ...messages,
    userMessage,
  ];

  setMessages(updatedMessages);

  setLoading(true);

  try {

    const response = await api.post("/chat", {

      message: text,

      persona: selectedPersona,

      history: messages,

    });

    const aiMessage = {

      role: "assistant",

      content: response.data.reply,

    };

    setMessages([
      ...updatedMessages,
      aiMessage,
    ]);

  } catch (error) {

    console.log(error);

    setMessages([
      ...updatedMessages,

      {

        role: "assistant",

        content:
          "Something went wrong. Please try again.",

      },

    ]);

  } finally {

    setLoading(false);

  }

};

  return (
    <div className="h-screen bg-slate-100 flex flex-col">

      <Navbar />

      <div className="flex flex-1 overflow-hidden">

        <Sidebar
          selectedPersona={selectedPersona}
          onSelectPersona={handlePersonaChange}
        />

        <main className="flex flex-col flex-1 bg-white">

          <ChatWindow
            messages={messages}
            loading={loading}
          />

          <ChatInput
            onSend={handleSendMessage}
            loading={loading}
          />

        </main>

      </div>

    </div>
  );
}

export default App;