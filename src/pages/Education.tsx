export default function Education() {
  return (
    <div
      className="min-h-screen bg-cover bg-center"
      style={{ backgroundImage: "url('/graduate.jpg')" }}
    >
      <div className="bg-white/90 p-8 rounded-xl max-w-3xl mx-auto mt-10 shadow-lg">
        <h1 className="text-3xl font-bold text-center mb-8 border-b-4 border-green-600 inline-block pb-2">
          🎓 My Education Journey
        </h1>

        {/* Wollo University */}
        <div className="mb-6 p-5 bg-gray-50 rounded-lg border-l-4 border-blue-500 shadow hover:scale-[1.02] transition">
          <h2 className="text-xl font-semibold text-yellow-600">Wollo University</h2>
          <h4 className="text-green-600 font-medium">BSc in Computer Science (2021–2025)</h4>
          <ul className="list-disc pl-6 mt-2 text-gray-700">
            <li className="font-bold text-red-600">
              Cumulative Grade Point (CGPA): 3.83 / 4.00
            </li>
            <li>Ethiopian University Exit Exam: 91 / 100</li>
          </ul>
        </div>

        {/* Limatber School */}
        <div className="mb-6 p-5 bg-gray-50 rounded-lg border-l-4 border-blue-500 shadow hover:scale-[1.02] transition">
          <h3 className="text-lg font-semibold">Limatber Secondary & Preparatory School, Gondar</h3>
          <h4 className="text-green-600 font-medium">Preparatory Certificate (2019–2021)</h4>
          <ul className="list-disc pl-6 mt-2 text-gray-700">
            <li>University Entrance Exam (UEE) Score: 544 / 700</li>
            <li>Stream: Natural Science</li>
          </ul>
        </div>

        {/* Secondary School */}
        <div className="mb-6 p-5 bg-gray-50 rounded-lg border-l-4 border-blue-500 shadow hover:scale-[1.02] transition">
          <h3 className="text-lg font-semibold">Secondary School Leaving Certificate</h3>
          <h4 className="text-green-600 font-medium">(2017–2019)</h4>
          <ul className="list-disc pl-6 mt-2 text-gray-700">
            <li>Grade: 3.80 / 4.00</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
