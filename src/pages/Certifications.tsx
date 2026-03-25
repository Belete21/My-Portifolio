export default function Certifications() {
  const certificates = [
    { title: "Exit Exam Certificate", file: "/certificates/exit_exam.jpg" },
    { title: "Udacity Certificate", file: "/certificates/udacity.jpg" },
    { title: "Wollo Tutorial Certificate", file: "/certificates/wollo_tutorial.jpg" },
  ];

  const digitalLiteracy = [
    { title: "Digital Literacy Certificate 1", file: "/certificates/digital_literacy/digital_literacy1.jpg" },
    { 
        title: "Digital Literacy Certificate 2", file: "/certificates/digital_literacy/digital_literacy2.jpg" },
            { title: "Digital Literacy Certificate 3", file: "/certificates/digital_literacy/digital_literacy3.jpg" },
    { 
        title: "Digital Literacy Certificate 4", file: "/certificates/digital_literacy/digital_literacy4.jpg" },
    // Add more files as needed
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 to-green-50 p-8">
      <div className="bg-white p-8 rounded-xl max-w-5xl mx-auto shadow-lg">
        <h1 className="text-3xl font-bold text-center mb-8 border-b-4 border-green-600 inline-block pb-2">
          📜 My Certifications
        </h1>

        {/* General Certificates */}
        <h2 className="text-xl font-semibold text-green-700 mb-4">General Certificates</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {certificates.map((cert, i) => (
            <div key={i} className="text-center">
              <img
                src={cert.file}
                alt={cert.title}
                className="rounded-lg shadow-md hover:scale-105 transition"
              />
              <p className="mt-2 font-semibold text-green-700">{cert.title}</p>
            </div>
          ))}
        </div>

        {/* Digital Literacy Certificates */}
        <h2 className="text-xl font-semibold text-green-700 mb-4">Digital Literacy Certificates</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {digitalLiteracy.map((cert, i) => (
            <div key={i} className="text-center">
              <img
                src={cert.file}
                alt={cert.title}
                className="rounded-lg shadow-md hover:scale-105 transition"
              />
              <p className="mt-2 font-semibold text-green-700">{cert.title}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
