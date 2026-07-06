import ReactMarkdown from "react-markdown";
import { FaUserCircle } from "react-icons/fa";
import { FaRobot } from "react-icons/fa6";

const MessageBubble = ({ message }) => {
  const isUser = message.role === "user";

  return (
    <div
      className={`flex gap-4 ${
        isUser ? "justify-end" : "justify-start"
      }`}
    >
      {!isUser && (
        <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center shrink-0">
          <FaRobot />
        </div>
      )}

      <div
        className={`
          max-w-2xl
          rounded-2xl
          px-5
          py-4
          shadow-sm

          ${
            isUser
              ? "bg-blue-600 text-white"
              : "bg-white border border-gray-200"
          }
        `}
      >
        <ReactMarkdown
          components={{
            code({
              inline,
              children,
            }) {
              if (inline) {
                return (
                  <code className="bg-gray-200 text-red-600 px-1 rounded">
                    {children}
                  </code>
                );
              }

              return (
                <pre className="bg-gray-900 text-green-300 rounded-lg p-4 overflow-x-auto mt-3">
                  <code>{children}</code>
                </pre>
              );
            },
          }}
        >
          {message.content}
        </ReactMarkdown>
      </div>

      {isUser && (
        <div className="w-10 h-10 rounded-full bg-gray-700 text-white flex items-center justify-center shrink-0">
          <FaUserCircle />
        </div>
      )}
    </div>
  );
};

export default MessageBubble;