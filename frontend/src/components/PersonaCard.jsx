import { FaCheckCircle } from "react-icons/fa";

const PersonaCard = ({ persona, selected, onClick }) => {
  return (
    <div
      onClick={onClick}
      className={`
        cursor-pointer
        rounded-2xl
        border-2
        p-5
        transition-all
        duration-300
        hover:shadow-lg
        hover:-translate-y-1

        ${
          selected
            ? "border-blue-500 bg-blue-50"
            : "border-gray-200 bg-white"
        }
      `}
    >
      <div className="flex items-center gap-4">

        <div
          className={`
            w-14
            h-14
            rounded-xl
            flex
            items-center
            justify-center
            text-white
            text-2xl
            ${persona.color}
          `}
        >
          {persona.icon}
        </div>

        <div className="flex-1">

          <h3 className="font-bold text-gray-800">
            {persona.name}
          </h3>

          <p className="text-sm text-gray-500 mt-1">
            {persona.role}
          </p>

        </div>

      </div>

      <div className="mt-5">

        {selected ? (

          <div className="flex items-center gap-2 text-green-600 font-medium">

            <FaCheckCircle />

            Selected

          </div>

        ) : (

          <button
            className="
              w-full
              py-2
              rounded-lg
              bg-gray-100
              hover:bg-gray-200
              transition
              font-medium
            "
          >
            Select
          </button>

        )}

      </div>
    </div>
  );
};

export default PersonaCard;