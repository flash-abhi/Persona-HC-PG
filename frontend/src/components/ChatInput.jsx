import { useRef, useState } from "react";
import { FiSend } from "react-icons/fi";
import { HiOutlinePaperClip } from "react-icons/hi2";

const MAX_ROWS = 6;

const ChatInput = ({ onSend, loading }) => {
  const [message, setMessage] = useState("");

  const textareaRef = useRef(null);

  const autoResize = () => {
    const textarea = textareaRef.current;

    if (!textarea) return;

    textarea.style.height = "auto";

    const lineHeight = 24;
    const maxHeight = lineHeight * MAX_ROWS;

    textarea.style.height =
      Math.min(textarea.scrollHeight, maxHeight) + "px";
  };

  const handleChange = (e) => {
    setMessage(e.target.value);
    autoResize();
  };

  const handleSend = () => {
    const text = message.trim();

    if (!text || loading) return;

    onSend(text);

    setMessage("");

    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
    }
  };

  const handleKeyDown = (e) => {
    // Press Enter to send
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="border-t bg-white px-6 py-5">

      <div className="max-w-4xl mx-auto">

        <div className="flex items-end gap-3 rounded-2xl border border-gray-300 bg-white px-4 py-3 shadow-sm">

          {/* Attachment Button */}

          <button
            disabled
            className="text-gray-400 cursor-not-allowed"
            title="Coming Soon"
          >
            <HiOutlinePaperClip size={22} />
          </button>

          {/* Text Area */}

          <textarea
            ref={textareaRef}
            rows={1}
            value={message}
            disabled={loading}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            placeholder="Ask anything..."
            className="
              flex-1
              resize-none
              outline-none
              bg-transparent
              max-h-40
              text-gray-700
              placeholder:text-gray-400
            "
          />

          {/* Send Button */}

          <button
            onClick={handleSend}
            disabled={loading || !message.trim()}
            className={`
              h-11
              w-11
              rounded-full
              flex
              items-center
              justify-center
              transition

              ${
                message.trim() && !loading
                  ? "bg-blue-600 hover:bg-blue-700 text-white"
                  : "bg-gray-200 text-gray-400 cursor-not-allowed"
              }
            `}
          >
            <FiSend size={18} />
          </button>

        </div>

        <div className="flex justify-between mt-3 text-xs text-gray-400">

          <span>
            Press <b>Enter</b> to send •
            <b> Shift + Enter</b> for new line
          </span>

          <span>
            {message.length} characters
          </span>

        </div>

      </div>

    </div>
  );
};

export default ChatInput;