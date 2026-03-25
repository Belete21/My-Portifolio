export default function Home() {
  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center bg-cover bg-center text-white"
      style={{ backgroundImage: "url('/digital.jpg')" }}
    >
      {/* Hero Section */}
      <div className="bg-black/60 p-8 rounded-xl text-center shadow-lg">
        <img
          src="/profile.jpg"
          alt="Profile Picture"
          className="w-48 h-48 rounded-full mx-auto mb-6 border-4 border-green-500 shadow-md"
        />

        <h1 className="text-3xl font-bold mb-2">Mr. Belete Sisay Dasew</h1>
        <h2 className="text-xl text-green-400 mb-4">BSc. in Computer Science</h2>
        <p className="text-lg">📍 Addis Ababa, Ethiopia</p>
      </div>

      {/* Footer */}
      <footer className="mt-10 text-center text-sm text-gray-200">
        <p>&copy; 2025 Belete Sisay Dasew. All Rights Reserved.</p>
      </footer>
    </div>
  );
}
