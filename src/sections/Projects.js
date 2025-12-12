export default function Projects() {
  const projects = [
    { 
      title: "CRUD Web App", 
      desc: "A Simple CRUD application.",
      link: "https://crudweb-six.vercel.app/"
    },
    { 
      title: "CRUD Mobile App", 
      desc: "A Simple CRUD application.",
      link: "https://crudmob.vercel.app/"
    },
    { 
      title: "Cross Platform Scheduling App Web", 
      desc: "Email:admin@gmail,com | Password:admin123.",
      link: "https://schedweb.vercel.app/"
    },
    { 
      title: "Cross Platform Scheduling App Mobile", 
      desc: "",
      link: "https://schedmobile.vercel.app/"
    },
  ];

  return (
    <section
      id="projects"
      className="min-h-screen bg-slate-900 text-slate-100 px-10 py-20"
    >
      <h2 className="text-4xl font-bold text-indigo-400 mb-6">Projects</h2>

      <div className="grid md:grid-cols-3 gap-6">
        {projects.map((p, i) => (
          <a 
            key={i}
            href={p.link}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-slate-800 p-6 rounded-lg shadow-lg border border-slate-700 hover:border-indigo-400 hover:scale-[1.03] transition transform block"
          >
            <h3 className="text-2xl text-indigo-300 font-semibold">{p.title}</h3>
            <p className="mt-2 text-slate-300">{p.desc}</p>

            <button className="mt-4 px-4 py-2 bg-indigo-500 hover:bg-indigo-600 text-white rounded-md">
              View Project
            </button>
          </a>
        ))}
      </div>
    </section>
  );
}
