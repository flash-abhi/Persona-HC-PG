import { FaRobot } from "react-icons/fa6";

const EmptyState = () => {
  return (
    <div className="flex-1 flex items-center justify-center bg-slate-50">

      <div className="text-center max-w-xl">

        <div className="w-24 h-24 rounded-full bg-blue-600 text-white mx-auto flex items-center justify-center text-5xl shadow-lg">

          <FaRobot />

        </div>

        <h2 className="text-3xl font-bold text-gray-800 mt-8">

          AI Persona Chat

        </h2>

        <p className="text-gray-600 mt-4 leading-7">

          Select a persona from the sidebar and ask any
          programming question.

        </p>

        <div className="grid grid-cols-2 gap-4 mt-10">

          <div className="bg-white rounded-xl shadow p-5">

            <h3 className="font-bold">
              👨‍🏫 Hitesh Choudhary
            </h3>

            <p className="text-sm text-gray-500 mt-2">

              Friendly, beginner-focused,
              Hinglish explanations.

            </p>

          </div>

          <div className="bg-white rounded-xl shadow p-5">

            <h3 className="font-bold">
              👨‍💻 Piyush Garg
            </h3>

            <p className="text-sm text-gray-500 mt-2">

              Architecture, backend,
              production-ready mindset.

            </p>

          </div>

        </div>

      </div>

    </div>
  );
};

export default EmptyState;