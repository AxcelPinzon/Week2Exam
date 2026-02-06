import homePhoto from "../assets/homephoto.jpg";

export default function Home() {
  return (
    <section
      id="home"
      className="min-h-screen pt-24 flex items-center justify-center relative overflow-hidden"
    >
      {/* Animated gradient background */}
      <div className="absolute inset-0 animate-gradient bg-gradient-to-r from-[#024a55] via-[#005461] to-[#0C7779]"></div>

      {/* Floating 3D circles */}
      <div className="absolute w-96 h-96 bg-[#3BC1A8] rounded-full opacity-20 -top-20 -left-20 animate-pulse-slow"></div>
      <div className="absolute w-72 h-72 bg-[#249E94] rounded-full opacity-20 -bottom-16 -right-16 animate-pulse-slow"></div>

      <div className="text-center relative z-10">
        <img
          src={homePhoto}
          alt="Rob Domrique"
          className="w-60 h-60 rounded-full mx-auto mb-4 border-4 border-[#3BC1A8] shadow-2xl animate-fade-up"
        />
        <h2 className="text-3xl font-bold text-[#3BC1A8] mb-2 animate-fade-up delay-100">
          Joe Axcel Pinzon
        </h2>
        <p className="text-[#249E94] text-lg animate-fade-up delay-200">BSIT Student</p>
      </div>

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

        @keyframes pulse {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.05);
          }
        }

        @keyframes gradientShift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        .animate-fade-up {
          animation: fadeUp 0.8s ease forwards;
        }
        .animate-fade-up.delay-100 {
          animation-delay: 0.1s;
        }
        .animate-fade-up.delay-200 {
          animation-delay: 0.2s;
        }
        .animate-pulse-slow {
          animation: pulse 6s ease-in-out infinite;
        }

        .animate-gradient {
          background-size: 300% 300%;
          animation: gradientShift 15s ease infinite;
        }
      `}</style>
    </section>
  );
}
