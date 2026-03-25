export default function About() {
  return (
    <div
      className="min-h-screen bg-cover bg-center p-6"
      style={{ backgroundImage: "url('/about.jpg')" }}
    >
      {/* Overlay card for readability */}
      <div className="bg-white/90 p-8 rounded-xl max-w-3xl mx-auto shadow-lg">
        <h1 className="text-3xl font-bold text-center mb-6 border-b-4 border-green-600 inline-block pb-2">
          About Me
        </h1>

        <p className="mb-4 text-gray-700 leading-relaxed">
          Hello! I am <span className="font-semibold text-green-600">Belete Sisay</span>. 
          I hold a <span className="font-semibold text-green-600">Bachelor of Science in Computer Science</span> 
          from Wollo University, Kombolcha Institute of Technology (KIOT). 
          I am passionate about <span className="font-semibold text-green-600">AI-driven systems</span> and 
          <span className="font-semibold text-green-600">fintech platforms</span>, as well as building responsive and user-friendly applications. 
          I enjoy solving complex problems with clean, efficient code and continuously learning new technologies.
        </p>

        <p className="mb-4 text-gray-700 leading-relaxed">
          I currently live in <span className="font-semibold text-green-600">Addis Ababa, Ethiopia</span>. 
          Beyond programming, I am passionate about sharing knowledge through voluntary teaching, 
          discovering innovative technologies, and maintaining a healthy lifestyle through physical exercise. 
          I also enjoy relaxing by watching exciting sports events.
        </p>

        <h2 className="text-xl font-semibold mt-6 text-orange-600 border-l-4 border-orange-500 pl-3">
          ✨ My Hobbies & Interests
        </h2>
        <ul className="mt-3 space-y-2 text-gray-800">
          <li className="bg-white shadow-md rounded-lg p-3 hover:bg-green-50 transition">
            👨‍🏫 Teaching voluntarily & tutoring
          </li>
          <li className="bg-white shadow-md rounded-lg p-3 hover:bg-green-50 transition">
            💻 Coding & exploring new technologies
          </li>
          <li className="bg-white shadow-md rounded-lg p-3 hover:bg-green-50 transition">
            🤝 Voluntary activities
          </li>
          <li className="bg-white shadow-md rounded-lg p-3 hover:bg-green-50 transition">
            🏋️ Physical exercise & fitness
          </li>
          <li className="bg-white shadow-md rounded-lg p-3 hover:bg-green-50 transition">
            ⚽ Watching and enjoying sports
          </li>
        </ul>

        <h2 className="text-xl font-semibold mt-8 text-orange-600 border-l-4 border-orange-500 pl-3">
          📄 Career Objective & Resume Queries
        </h2>
        <ul className="mt-3 space-y-2 text-gray-800">
          <li>
            💡 Open to roles in <span className="font-semibold text-green-600">backend development</span>, <span className="font-semibold text-green-600">cloud systems</span>, and <span className="font-semibold text-green-600">embedded C programming</span>.
          </li>
          <li>🌍 Interested in contributing to innovative projects that impact real-world communities.</li>
          <li>🤝 Eager to join collaborative, diverse teams that encourage <span className="font-semibold text-green-600">continuous learning & mentorship</span>.</li>
          <li>🚀 Long-term goal: specialize in <span className="font-semibold text-green-600">AI-driven systems</span> and <span className="font-semibold text-green-600">fintech platforms</span>.</li>
          <li>🔥 Highly <span className="font-semibold text-green-600">motivated</span>, adaptable, and committed to continuous growth with strong <span className="font-semibold text-green-600">teamwork</span> and collaboration skills.</li>
        </ul>
      </div>
    </div>
  );
}
