export default function Skills() {
  return (
    <div
      className="min-h-screen bg-cover bg-center p-8"
      style={{ backgroundImage: "url('/experience.jpg')" }}
    >
      {/* Overlay card for readability */}
      <div className="bg-white/90 p-8 rounded-xl max-w-3xl mx-auto shadow-lg">
        <h1 className="text-3xl font-bold text-center mb-8 border-b-4 border-cyan-500 inline-block pb-2">
          🛠 My Skills
        </h1>

        {/* Frontend */}
        <h2 className="text-xl font-semibold text-teal-700 mb-4">Frontend</h2>
        <ul className="space-y-3 mb-6">
          <li className="bg-gray-50 p-3 rounded-lg shadow hover:bg-green-50 transition">
            HTML, CSS, JavaScript
          </li>
          <li className="bg-gray-50 p-3 rounded-lg shadow hover:bg-green-50 transition">
            React, Flutter
          </li>
        </ul>

        {/* Backend */}
        <h2 className="text-xl font-semibold text-teal-700 mb-4">Backend</h2>
        <ul className="space-y-3 mb-6">
          <li className="bg-gray-50 p-3 rounded-lg shadow hover:bg-green-50 transition">
            Python, Java, C, C++
          </li>
          <li className="bg-gray-50 p-3 rounded-lg shadow hover:bg-green-50 transition">
            MySQL, PHP
          </li>
        </ul>

        {/* Other Technical Skills */}
        <h2 className="text-xl font-semibold text-teal-700 mb-4">
          Other Technical Skills
        </h2>
        <ul className="space-y-3">
          <li className="bg-gray-50 p-3 rounded-lg shadow hover:bg-green-50 transition">
            Configuring System Security
          </li>
          <li className="bg-gray-50 p-3 rounded-lg shadow hover:bg-green-50 transition">
            System Administration
          </li>
          <li className="bg-gray-50 p-3 rounded-lg shadow hover:bg-green-50 transition">
            Algorithm Analysis
          </li>
          <li className="bg-gray-50 p-3 rounded-lg shadow hover:bg-green-50 transition">
            Graphic Design
          </li>
        </ul>
      </div>
    </div>
  );
}
