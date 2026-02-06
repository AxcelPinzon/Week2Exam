import { useState, useEffect } from "react";

export default function Contact() {
  // Load reviews from localStorage
  const [reviews, setReviews] = useState(() => {
    const saved = localStorage.getItem("reviews");
    return saved ? JSON.parse(saved) : [];
  });
  const [newReview, setNewReview] = useState("");
  const [rating, setRating] = useState(0);

  // Save reviews to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("reviews", JSON.stringify(reviews));
  }, [reviews]);

  const handleAddReview = () => {
    if (!newReview.trim() || rating === 0) return;

    const review = { text: newReview, rating };
    setReviews([review, ...reviews]);
    setNewReview("");
    setRating(0);
  };

  const handleDeleteReview = (index) => {
    const updated = reviews.filter((_, i) => i !== index);
    setReviews(updated);
  };

  return (
    <section
      id="contact"
      className="min-h-screen pt-24 relative overflow-hidden flex flex-col items-center justify-center px-6"
    >
      {/* 3D animated gradient background */}
      <div className="absolute inset-0 animate-gradient bg-gradient-to-r from-[#005461] via-[#0C7779] to-[#249E94]"></div>
      {/* Floating 3D shapes */}
      <div className="absolute w-32 h-32 bg-[#3BC1A8] rounded-full opacity-20 -top-16 -left-16 animate-float-slow"></div>
      <div className="absolute w-24 h-24 bg-[#249E94] rounded-full opacity-20 top-1/3 right-20 animate-float-slow"></div>
      <div className="absolute w-28 h-28 bg-[#0C7779] rounded-full opacity-20 bottom-16 left-1/3 animate-float-slow"></div>

      <h2 className="text-3xl font-bold text-[#3BC1A8] text-center mb-10 relative z-10 animate-fade-up">
        Contact
      </h2>

      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10 relative z-10">
        {/* Reviews Box */}
        <div className="bg-[#0C7779] text-[#3BC1A8] p-6 rounded-xl shadow-lg">
          <h3 className="font-bold mb-4 text-xl">⭐ Leave a Review</h3>
          <textarea
            className="w-full p-3 rounded resize-none text-black"
            rows={4}
            placeholder="Write your review..."
            value={newReview}
            onChange={(e) => setNewReview(e.target.value)}
          />

          {/* Star Rating */}
          <div className="flex mt-3 mb-4">
            {[1, 2, 3, 4, 5].map((star) => (
              <span
                key={star}
                className={`text-2xl cursor-pointer transition-transform ${
                  rating >= star ? "text-yellow-400 scale-125" : "text-gray-300"
                }`}
                onClick={() => setRating(star)}
              >
                ★
              </span>
            ))}
          </div>

          <button
            onClick={handleAddReview}
            className="px-6 py-2 bg-[#3BC1A8] text-white rounded-lg font-semibold hover:bg-[#249E94] transition-colors duration-300"
          >
            Submit
          </button>

          {/* Display Reviews */}
          <div className="mt-6 space-y-4 max-h-96 overflow-y-auto">
            {reviews.length === 0 && <p className="text-white">No reviews yet.</p>}
            {reviews.map((review, i) => (
              <div
                key={i}
                className="bg-white p-4 rounded shadow flex justify-between items-start"
              >
                <div>
                  <div className="flex mb-2">
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <span key={idx} className="text-yellow-400 text-lg">
                        ★
                      </span>
                    ))}
                  </div>
                  <p className="text-black">{review.text}</p>
                </div>
                <button
                  onClick={() => handleDeleteReview(i)}
                  className="ml-4 text-red-500 font-bold"
                >
                  ✖
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Contact Info Box */}
        <div className="bg-[#0C7779] text-[#3BC1A8] p-6 rounded-xl shadow-lg">
          <h3 className="font-bold mb-4 text-xl">📞 Contact Info</h3>
          <p>📱 +63 969 013 9001</p>
          <p>✉️ pinzonjoeaxcel@gmail.com</p>
          <p>🐦 Twitter: @JOWS</p>
          <p>📸 Instagram: @AXCZUL</p>
        </div>
      </div>

      {/* Tailwind custom animations */}
      <style jsx>{`
        @keyframes fadeUp {
          0% {
            opacity: 0;
            transform: translateY(20px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-up {
          animation: fadeUp 0.8s ease forwards;
        }

        @keyframes floatSlow {
          0% {
            transform: translateY(0) rotate(0deg);
          }
          50% {
            transform: translateY(-15px) rotate(5deg);
          }
          100% {
            transform: translateY(0) rotate(0deg);
          }
        }
        .animate-float-slow {
          animation: floatSlow 8s ease-in-out infinite;
        }

        @keyframes gradientShift {
          0% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
          100% {
            background-position: 0% 50%;
          }
        }
        .animate-gradient {
          background-size: 300% 300%;
          animation: gradientShift 15s ease infinite;
        }
      `}</style>
    </section>
  );
}
