export default function About() {
  return (
    <section
      id="about"
      className="min-h-screen pt-24 flex items-center justify-center relative overflow-hidden"
    >
      {/* Animated gradient background */}
      <div className="absolute inset-0 animate-gradient bg-gradient-to-r from-[#005461] via-[#0C7779] to-[#249E94]"></div>

      {/* Floating 3D objects */}
      <div className="absolute w-20 h-20 bg-[#3BC1A8] rounded-full opacity-30 -top-10 -left-10 animate-pulse-slow"></div>
      <div className="absolute w-16 h-16 bg-[#249E94] rounded-full opacity-30 top-1/4 right-20 animate-pulse-slow"></div>
      <div className="absolute w-24 h-24 bg-[#0C7779] rounded-full opacity-30 bottom-10 left-1/3 animate-pulse-slow"></div>

      {/* Optional: icons representing digital media */}
      <div className="absolute top-20 left-1/2 transform -translate-x-1/2 animate-float-slow text-[#3BC1A8] text-4xl">🎨</div>
      <div className="absolute top-1/2 right-1/4 animate-float-slow text-[#249E94] text-4xl">💬</div>
      <div className="absolute bottom-1/3 left-1/4 animate-float-slow text-[#0C7779] text-4xl">💻</div>

      {/* Content */}
      <div className="max-w-3xl mx-auto text-center px-6 relative z-10">
        <h2 className="text-3xl font-bold mb-6 text-[#3BC1A8] animate-fade-up">About</h2>
        <p className="text-[#249E94] text-lg animate-fade-up delay-100">
          Currently pursuing my degree in Multimedia Arts, I am passionate about connecting with people through digital media. I bring a warm, human-centered perspective to my creative work, balancing professional technical skills with an intuitive understanding of user experience.
        </p>
      </div>

      {/* Tailwind custom animations */}
      <style jsx>{`
        @keyframes fadeUp {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-up {
          animation: fadeUp 0.8s ease forwards;
        }
        .animate-fade-up.delay-100 {
          animation-delay: 0.1s;
        }

        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
        .animate-pulse-slow {
          animation: pulse 6s ease-in-out infinite;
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

        @keyframes floatSlow {
          0% { transform: translateY(0); }
          50% { transform: translateY(-15px); }
          100% { transform: translateY(0); }
        }
        .animate-float-slow {
          animation: floatSlow 8s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
}
