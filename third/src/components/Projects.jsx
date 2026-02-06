import { useState } from "react";
import videoProject from "../assets/projects/video_editing.jpg";
import animationProject from "../assets/projects/animation.jpg";
import designProject from "../assets/projects/digital_design.jpg";
import interactiveProject from "../assets/projects/interactive_media.jpg";
import socialProject from "../assets/projects/social_media.jpg";

export default function Projects() {
  const projects = [
    {
      title: "Video Editing Project",
      description:
        "Edited and produced engaging multimedia content for online platforms, including promotional videos, tutorials, and event highlights.",
      image: videoProject,
    },
    {
      title: "2D/3D Animation Project",
      description:
        "Created 2D and 3D animations for storytelling and interactive media, combining creativity with technical precision.",
      image: animationProject,
    },
    {
      title: "Digital Design Project",
      description:
        "Designed visually compelling digital graphics and layouts for web, social media, and multimedia campaigns.",
      image: designProject,
    },
    {
      title: "Interactive Media Project",
      description:
        "Developed interactive multimedia experiences, integrating visuals, sound, and user interaction for engaging digital storytelling.",
      image: interactiveProject,
    },
    {
      title: "Social Media Multimedia Campaign",
      description:
        "Planned and executed multimedia campaigns across social media platforms, including graphics, videos, and interactive content to increase engagement.",
      image: socialProject,
    },
  ];

  const [activeProject, setActiveProject] = useState(null);

  return (
    <section
      id="projects"
      className="min-h-screen pt-24 relative overflow-hidden flex flex-col items-center justify-center px-6"
    >
      {/* 3D animated gradient background */}
      <div className="absolute inset-0 animate-gradient bg-gradient-to-r from-[#005461] via-[#0C7779] to-[#249E94]"></div>

      {/* Floating 3D shapes */}
      <div className="absolute w-32 h-32 bg-[#3BC1A8] rounded-full opacity-20 -top-16 -left-16 animate-float-slow"></div>
      <div className="absolute w-24 h-24 bg-[#249E94] rounded-full opacity-20 top-1/3 right-20 animate-float-slow"></div>
      <div className="absolute w-28 h-28 bg-[#0C7779] rounded-full opacity-20 bottom-16 left-1/3 animate-float-slow"></div>

      <h2 className="text-3xl font-bold text-[#3BC1A8] text-center mb-10 relative z-10 animate-fade-up">
        Projects
      </h2>

      {/* Projects Grid */}
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8 relative z-10">
        {projects.map((project, i) => (
          <div
            key={i}
            className="bg-[#0C7779] text-[#3BC1A8] rounded-xl shadow-lg overflow-hidden transform transition-transform duration-300 hover:scale-105 hover:shadow-2xl animate-fade-up cursor-pointer"
            style={{ animationDelay: `${0.2 + i * 0.1}s` }}
            onClick={() => setActiveProject(i)}
          >
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-48 object-cover"
            />
            <div className="p-6">
              <h3 className="text-xl font-bold mb-2">{project.title}</h3>
              <p className="text-[#249E94] line-clamp-3">{project.description}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Fullscreen Project Description Modal */}
      {activeProject !== null && (
        <div
          className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50 p-6 transition-all duration-500 opacity-0 animate-fade-in"
          onClick={() => setActiveProject(null)}
        >
          <div className="bg-white rounded-xl p-10 max-w-3xl text-center shadow-2xl transform transition-transform duration-500 scale-90 animate-scale-up">
            <img
              src={projects[activeProject].image}
              alt={projects[activeProject].title}
              className="w-full h-64 object-cover rounded-lg mb-6"
            />
            <h3 className="text-3xl font-bold mb-6 text-[#005461]">
              {projects[activeProject].title}
            </h3>
            <p className="text-[#024a55] text-lg">
              {projects[activeProject].description}
            </p>
            <button
              onClick={() => setActiveProject(null)}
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
          0% {
            opacity: 0;
            transform: translateY(20px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-up {
          animation: fadeUp 0.8s ease forwards;
        }

        @keyframes floatSlow {
          0% {
            transform: translateY(0) rotate(0deg);
          }
          50% {
            transform: translateY(-15px) rotate(5deg);
          }
          100% {
            transform: translateY(0) rotate(0deg);
          }
        }
        .animate-float-slow {
          animation: floatSlow 8s ease-in-out infinite;
        }

        @keyframes gradientShift {
          0% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
          100% {
            background-position: 0% 50%;
          }
        }
        .animate-gradient {
          background-size: 300% 300%;
          animation: gradientShift 15s ease infinite;
        }

        @keyframes fadeIn {
          0% {
            opacity: 0;
          }
          100% {
            opacity: 1;
          }
        }
        .animate-fade-in {
          animation: fadeIn 0.5s ease forwards;
        }

        @keyframes scaleUp {
          0% {
            transform: scale(0.9);
            opacity: 0;
          }
          100% {
            transform: scale(1);
            opacity: 1;
          }
        }
        .animate-scale-up {
          animation: scaleUp 0.5s ease forwards;
        }
      `}</style>
    </section>
  );
}
