import Navbar from "../components/Navbar";

const Yoga = () => {
  return (
    <div className="min-h-screen bg-[#F7F8F2]">
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 py-8">

        <h1 className="text-3xl font-bold">
          Personalized Yoga
        </h1>

        <div className="grid md:grid-cols-3 gap-6 mt-8">

          {["Morning Yoga", "Meditation", "Breathing Exercise"].map((item) => (
            <div
              key={item}
              className="bg-white rounded-3xl shadow-sm p-6"
            >
              <h2 className="text-xl font-semibold">
                {item}
              </h2>

              <p className="mt-3 text-gray-500">
                20 Minutes • Beginner
              </p>

              <button className="mt-6 bg-green-600 text-white w-full py-3 rounded-xl">
                Start Session
              </button>
            </div>
          ))}

        </div>

      </div>
    </div>
  );
};

export default Yoga;