const TypingIndicator = () => {
  return (
    <div className="flex items-center gap-4">

      <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white">
        🤖
      </div>

      <div className="bg-white border rounded-2xl px-5 py-4 shadow-sm">

        <div className="flex gap-2">

          <span className="w-3 h-3 bg-gray-500 rounded-full animate-bounce"></span>

          <span className="w-3 h-3 bg-gray-500 rounded-full animate-bounce delay-150"></span>

          <span className="w-3 h-3 bg-gray-500 rounded-full animate-bounce delay-300"></span>

        </div>

      </div>

    </div>
  );
};

export default TypingIndicator;