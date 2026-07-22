import Navbar from "../components/Navbar";
import { FaSearch, FaStar } from "react-icons/fa";

const doctors = [
  {
    id: 1,
    name: "Dr. Priya Sharma",
    specialization: "Ayurvedic Specialist",
    experience: "10 Years",
    rating: "4.9",
  },
  {
    id: 2,
    name: "Dr. Rahul Verma",
    specialization: "Skin & Wellness",
    experience: "8 Years",
    rating: "4.8",
  },
  {
    id: 3,
    name: "Dr. Neha Gupta",
    specialization: "Digestive Health",
    experience: "12 Years",
    rating: "5.0",
  },
];

const Doctor = () => {
  return (
    <div className="min-h-screen bg-[#F7F8F2]">
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 py-8">

        <h1 className="text-3xl font-bold text-gray-800">
          Doctor Consultation
        </h1>

        <p className="text-gray-500 mt-2">
          Find the best Ayurvedic doctor for your health.
        </p>

        <div className="mt-6 bg-white rounded-2xl p-4 flex items-center gap-3 shadow-sm">
          <FaSearch className="text-gray-400" />

          <input
            type="text"
            placeholder="Search Doctor..."
            className="outline-none w-full"
          />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">

          {doctors.map((doctor) => (
            <div
              key={doctor.id}
              className="bg-white rounded-3xl shadow-sm p-6 hover:shadow-lg transition"
            >
              <img
                src={`https://ui-avatars.com/api/?name=${doctor.name}&background=4F7C4D&color=fff`}
                alt={doctor.name}
                className="w-20 h-20 rounded-full mx-auto"
              />

              <h2 className="text-xl font-semibold text-center mt-4">
                {doctor.name}
              </h2>

              <p className="text-gray-500 text-center">
                {doctor.specialization}
              </p>

              <div className="flex justify-between mt-6">
                <span>{doctor.experience}</span>

                <span className="flex items-center gap-1">
                  <FaStar className="text-yellow-500" />
                  {doctor.rating}
                </span>
              </div>

              <button className="w-full mt-6 bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl">
                Book Appointment
              </button>
            </div>
          ))}

        </div>

      </div>
    </div>
  );
};

export default Doctor;