import { FaRobot } from "react-icons/fa6";

const Navbar = () => {
  return (
    <header className="h-16 bg-white border-b border-gray-200 shadow-sm flex items-center justify-between px-8">

      {/* Left Side */}
      <div className="flex items-center gap-3">

        <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white text-xl shadow">
          <FaRobot />
        </div>

        <div>
          <h1 className="text-xl font-bold text-gray-800">
            AI Persona Chat
          </h1>

          <p className="text-sm text-gray-500">
            Prompt Engineering Project
          </p>
        </div>

      </div>

      {/* Right Side */}

      <div className="hidden md:flex items-center gap-2">

        <span className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></span>

        <span className="text-gray-600 text-sm font-medium">
          OpenAI Connected
        </span>

      </div>

    </header>
  );
};

export default Navbar;