import Header from "./header";
export default function Contact() {
  return (
    <>
      <Header />

      <div className="min-h-screen bg-gray-100 py-10">

        <h1 className="text-4xl font-bold text-center text-red-500 mb-8">
          📞 Contact Us
        </h1>

        <div className="max-w-4xl mx-auto bg-white p-8 rounded-lg shadow-lg">

          <p className="text-center text-gray-600 mb-8">
            We'd love to hear from you! If you have any questions,
            suggestions, or need support, feel free to contact us.
          </p>

          <div className="grid md:grid-cols-2 gap-8">

            <div>
              <h2 className="text-2xl font-semibold mb-4">
                📍 Contact Information
              </h2>

              <p className="mb-3">
                📧 <strong>Email:</strong> support@movieticket.com
              </p>

              <p className="mb-3">
                📱 <strong>Phone:</strong> +91 9336991973
              </p>

              <p className="mb-3">
                📍 <strong>Address:</strong> Prayagraj, Uttar Pradesh, India
              </p>

              <p>
                🕒 <strong>Support Hours:</strong> 9:00 AM - 9:00 PM
              </p>
            </div>

          </div>

        </div>

      </div>
    </>
  );
}