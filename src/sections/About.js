export default function About() {
  // Example achievements array
  const achievements = [
    {
      title: "Network Support and Security Certificate",
      link: "https://www.credly.com/badges/6cb0966c-9271-4b8c-85d4-1a9f615ee535/public_url"
    },
    {
      title: "JavaScript Essentials 1",
      link: "https://www.credly.com/badges/81c8794d-199f-4560-9614-cabd9f7c6b10/public_url"
    }
  ];

  return (
    <section
      id="about"
      className="min-h-screen bg-slate-800 text-slate-100 px-10 py-20"
    >
      <h2 className="text-4xl font-bold text-indigo-400 mb-6">About Me</h2>
      <p className="text-lg text-slate-300 max-w-3xl mb-10">
        I am a web developer specializing in creating beautiful interfaces and digital experiences.
        I enjoy solving complex problems, designing intuitive UI/UX, and building full-stack applications.
      </p>

      <h3 className="text-2xl font-semibold text-indigo-300 mb-4">Achievements</h3>
      <ul className="space-y-2">
        {achievements.map((achievement, index) => (
          <li key={index}>
            <a
              href={achievement.link}
              target="_blank"
              rel="noopener noreferrer"
              className="text-indigo-400 hover:text-indigo-200 underline"
            >
              {achievement.title}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
