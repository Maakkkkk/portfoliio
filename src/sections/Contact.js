export default function Contact() {
  return (
    <section
      id="contact"
      className="min-h-screen bg-slate-800 text-slate-100 px-10 py-20"
    >
      <h2 className="text-4xl font-bold text-indigo-400 mb-6">Contact Me</h2>

      <form className="max-w-lg space-y-4">
        <input type="text" placeholder="Your Name"
          className="w-full p-3 bg-slate-700 border border-slate-600 rounded text-slate-100" />

        <input type="email" placeholder="Your Email"
          className="w-full p-3 bg-slate-700 border border-slate-600 rounded text-slate-100" />

        <textarea placeholder="Your Message" rows="5"
          className="w-full p-3 bg-slate-700 border border-slate-600 rounded text-slate-100"></textarea>

        <button className="px-6 py-3 bg-indigo-500 hover:bg-indigo-600 transition text-white rounded-lg">
          Send Message
        </button>
      </form>
    </section>
  );
}
