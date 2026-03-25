export default function Experience() {
  const projects = [
    {
      title: "🎬 Cinema Booking System",
      description:
        "Built with HTML, CSS, JavaScript, MySQL & PHP for booking and managing movie tickets.",
      link: "https://github.com/Belete21",
    },
    {
      title: "😷 Face Mask Detector",
      description:
        "Developed using Python & Machine Learning to detect face mask compliance in real-time.",
      link: "https://github.com/Belete21",
    },
    {
      title: "📸 Photo-Studio Website",
      description:
        "Designed with HTML, CSS, and JavaScript to showcase services and manage studio bookings.",
      link: "https://github.com/Belete21",
    },
    {
      title: "🚦 Traffic Light Monitoring System",
      description:
        "Implemented in C language for embedded/low-level control with adaptive signal management.",
      link: "https://github.com/Belete21",
    },
  ];

  return (
    <div
      className="min-h-screen bg-cover bg-center p-8"
      style={{ backgroundImage: "url('/experience.jpg')" }}
    >
      <div className="bg-white/90 p-8 rounded-xl max-w-4xl mx-auto shadow-lg">
        <h1 className="text-3xl font-bold text-center mb-8 border-b-4 border-green-600 inline-block pb-2">
          💼 Experience
        </h1>

        <p className="mb-6 text-gray-700 leading-relaxed text-center">
          I have hands-on experience in developing and managing web applications
          using both frontend and backend technologies. My projects include
          responsive websites, APIs, database-driven applications, and systems
          programming.
        </p>

        {/* Projects Section */}
        <h2 className="text-xl font-semibold mt-6 text-orange-600 border-l-4 border-orange-500 pl-3">
          🚀 Projects
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
          {projects.map((project, i) => (
            <a
              key={i}
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="block bg-gray-50 shadow-md rounded-lg p-4 hover:bg-green-50 transition"
            >
              <h3 className="font-semibold text-green-600 mb-2">
                {project.title}
              </h3>
              <p className="text-gray-700">{project.description}</p>
            </a>
          ))}
        </div>

        {/* Skills Applied */}
        <h2 className="text-xl font-semibold mt-8 text-orange-600 border-l-4 border-orange-500 pl-3">
          💡 Skills Applied
        </h2>
        <ul className="mt-4 space-y-2 text-gray-800">
          <li>
            Proficient use of{" "}
            <span className="font-semibold text-green-600">
              Python, Java, and SQL
            </span>
          </li>
          <li>
            Experience with{" "}
            <span className="font-semibold text-green-600">
              AI-driven systems
            </span>{" "}
            and computer vision
          </li>
          <li>Database design and management for scalable applications</li>
          <li>Problem-solving and teamwork in collaborative projects</li>
        </ul>
      </div>
    </div>
  );
}
