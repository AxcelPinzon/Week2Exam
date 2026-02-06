export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full bg-[#005461] text-white z-50 shadow">
      <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-3">
        <h1 className="font-bold text-2xl text-[#3BC1A8]">JOW</h1>
        <div className="space-x-5 text-sm flex">
          <a href="#home" className="hover:text-[#249E94] transition-colors duration-300">Home</a>
          <a href="#about" className="hover:text-[#249E94] transition-colors duration-300">About</a>
          <a href="#skills" className="hover:text-[#249E94] transition-colors duration-300">Skills</a>
          <a href="#projects" className="hover:text-[#249E94] transition-colors duration-300">Projects</a>
          <a href="#contact" className="hover:text-[#249E94] transition-colors duration-300">Contact</a>
        </div>
      </div>
    </nav>
  );
}
