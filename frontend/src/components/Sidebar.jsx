import PersonaCard from "./PersonaCard";
import { FaChalkboardTeacher } from "react-icons/fa";
import { FaLaptopCode } from "react-icons/fa";

const Sidebar = ({ selectedPersona, onSelectPersona }) => {
  const personas = [
    {
      id: "hitesh",
      name: "Hitesh Choudhary",
      role: "Friendly Coding Mentor",
      icon: <FaChalkboardTeacher />,
      color: "bg-orange-500",
    },
    {
      id: "piyush",
      name: "Piyush Garg",
      role: "Senior Backend Engineer",
      icon: <FaLaptopCode />,
      color: "bg-blue-600",
    },
  ];

  return (
    <aside className="w-80 bg-white border-r border-gray-200 flex flex-col">

      {/* Header */}

      <div className="p-6 border-b">

        <h2 className="text-xl font-bold text-gray-800">
          Choose Persona
        </h2>

        <p className="text-sm text-gray-500 mt-1">
          Select who you want to chat with.
        </p>

      </div>

      {/* Persona Cards */}

      <div className="flex-1 overflow-y-auto p-5 space-y-5">

        {personas.map((persona) => (

          <PersonaCard
            key={persona.id}
            persona={persona}
            selected={selectedPersona === persona.id}
            onClick={() => onSelectPersona(persona.id)}
          />

        ))}

      </div>

      {/* Footer */}

      <div className="p-5 border-t bg-gray-50">

        <div className="rounded-xl bg-blue-50 border border-blue-100 p-4">

          <h3 className="font-semibold text-blue-700">
            💡 Tip
          </h3>

          <p className="text-sm text-gray-600 mt-2 leading-6">
            Switching personas starts a new conversation so each AI
            maintains its own teaching style and personality.
          </p>

        </div>

      </div>

    </aside>
  );
};

export default Sidebar;