export default function Navbar() {
  const scrollToSection = (id) => {
    document.getElementById(id).scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <nav className="fixed top-0 left-0 w-full bg-slate-900 text-slate-100 px-6 py-4 flex justify-between items-center shadow-lg z-50">
      <h1 className="text-2xl font-bold text-indigo-400 cursor-pointer"
        onClick={() => scrollToSection("home")}>
        MyPortfolio
      </h1>

      <div className="space-x-8">
        <button className="hover:text-indigo-400 transition" onClick={() => scrollToSection("home")}>
          Home
        </button>
        <button className="hover:text-indigo-400 transition" onClick={() => scrollToSection("about")}>
          About
        </button>
        <button className="hover:text-indigo-400 transition" onClick={() => scrollToSection("projects")}>
          Projects
        </button>
        <button className="hover:text-indigo-400 transition" onClick={() => scrollToSection("contact")}>
          Contact
        </button>
      </div>
    </nav>
  );
}
