export default function Contact() {
  return (
    <div
      className="min-h-screen bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url('/contact.jpg')" }}
    >
      {/* Overlay for readability */}
      <div className="min-h-screen bg-black/40 flex items-center justify-center p-8">
        
        <div className="bg-white/90 p-8 rounded-xl max-w-4xl w-full shadow-lg text-center">
          
          <h1 className="text-3xl font-bold mb-6 border-b-4 border-green-600 inline-block pb-2">
            ✉️ Contact Me
          </h1>

          <p className="text-gray-700 mb-8">
            Feel free to reach out for collaboration, opportunities, or professional discussions.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            <a
              href="mailto:21bsisay@gmail.com"
              className="flex items-center justify-center gap-3 bg-gray-50 p-5 rounded-xl shadow hover:bg-green-50 hover:scale-105 transition transform"
            >
              <span className="text-2xl">📧</span>
              <span className="font-semibold text-gray-700">Email Me</span>
            </a>

            <a
              href="tel:+251928355613"
              className="flex items-center justify-center gap-3 bg-gray-50 p-5 rounded-xl shadow hover:bg-green-50 hover:scale-105 transition transform"
            >
              <span className="text-2xl">📞</span>
              <span className="font-semibold text-gray-700">Call Me</span>
            </a>

            <a
              href="https://wa.me/251928355613"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 bg-gray-50 p-5 rounded-xl shadow hover:bg-green-50 hover:scale-105 transition transform"
            >
              <span className="text-2xl">📱</span>
              <span className="font-semibold text-gray-700">WhatsApp</span>
            </a>

            <a
              href="https://t.me/melke16lover"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 bg-gray-50 p-5 rounded-xl shadow hover:bg-green-50 hover:scale-105 transition transform"
            >
              <span className="text-2xl">📲</span>
              <span className="font-semibold text-gray-700">Telegram</span>
            </a>

          </div>

        </div>

      </div>
    </div>
  );
}