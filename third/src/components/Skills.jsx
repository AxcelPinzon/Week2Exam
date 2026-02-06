import { useState } from "react";

export default function Skills() {
  const skillsList = [
    { name: 'Customer Engagement', description: 'Building strong connections with customers and maintaining positive relationships.' },
    { name: 'Active Listening', description: 'Fully concentrating, understanding, and responding to customer needs effectively.' },
    { name: 'Conflict Resolution', description: 'Managing and resolving conflicts in a professional and constructive manner.' },
    { name: 'Social Media', description: 'Managing and creating content across social media platforms to engage audiences.' },
    { name: 'Chat Support', description: 'Providing real-time assistance and solutions through online chat platforms.' },
    { name: 'Team Collaboration', description: 'Working effectively with team members to achieve shared goals and objectives.' },
  ];

  const [activeSkill, setActiveSkill] = useState(null);

  return (
    <section
      id="skills"
      className="min-h-screen pt-24 relative overflow-hidden flex flex-col items-center justify-center px-6"
    >
      {/* Animated 3D gradient background */}
      <div className="absolute inset-0 animate-gradient bg-gradient-to-r from-[#005461] via-[#0C7779] to-[#249E94]"></div>

      {/* Floating 3D shapes */}
      <div className="absolute w-32 h-32 bg-[#3BC1A8] rounded-full opacity-20 -top-16 -left-16 animate-float-slow"></div>
      <div className="absolute w-24 h-24 bg-[#249E94] rounded-full opacity-20 top-1/4 right-20 animate-float-slow"></div>
      <div className="absolute w-28 h-28 bg-[#0C7779] rounded-full opacity-20 bottom-16 left-1/3 animate-float-slow"></div>

      {/* Section Title */}
      <h2 className="text-3xl font-bold text-[#3BC1A8] text-center mb-10 animate-fade-up">
        Skills
      </h2>

      {/* Skills Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-6 max-w-5xl mx-auto relative z-10">
        {skillsList.map((skill, i) => (
          <div
            key={i}
            className="bg-[#0C7779] text-[#3BC1A8] p-6 rounded-xl shadow-lg text-center cursor-pointer transform transition-all duration-300 hover:scale-110 hover:bg-[#249E94] animate-fade-up"
            style={{ animationDelay: `${0.2 + i * 0.1}s` }}
            onClick={() => setActiveSkill(i)}
          >
            {skill.name}
          </div>
        ))}
      </div>

      {/* Fullscreen Skill Description Overlay */}
      {activeSkill !== null && (
        <div
          className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50 p-6 transition-all duration-500 opacity-0 animate-fade-in"
          onClick={() => setActiveSkill(null)}
        >
          <div className="bg-white rounded-xl p-10 max-w-3xl text-center shadow-2xl transform transition-transform duration-500 scale-90 animate-scale-up">
            <h3 className="text-3xl font-bold mb-6 text-[#005461]">
              {skillsList[activeSkill].name}
            </h3>
            <p className="text-[#024a55] text-lg">{skillsList[activeSkill].description}</p>
            <button
              onClick={() => setActiveSkill(null)}
              className="mt-8 px-6 py-2 bg-[#3BC1A8] text-white rounded-lg font-semibold hover:bg-[#249E94] transition-colors duration-300"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Tailwind custom animations */}
      <style jsx>{`
        @keyframes fadeUp {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-up {
          animation: fadeUp 0.8s ease forwards;
        }

        @keyframes floatSlow {
          0% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-15px) rotate(5deg); }
          100% { transform: translateY(0) rotate(0deg); }
        }
        .animate-float-slow {
          animation: floatSlow 8s ease-in-out infinite;
        }

        @keyframes gradientShift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-gradient {
          background-size: 300% 300%;
          animation: gradientShift 15s ease infinite;
        }

        @keyframes fadeIn {
          0% { opacity: 0; }
          100% { opacity: 1; }
        }
        .animate-fade-in {
          animation: fadeIn 0.5s ease forwards;
        }

        @keyframes scaleUp {
          0% { transform: scale(0.9); opacity: 0; }
          100% { transform: scale(1); opacity: 1; }
        }
        .animate-scale-up {
          animation: scaleUp 0.5s ease forwards;
        }
      `}</style>
    </section>
  );
}
