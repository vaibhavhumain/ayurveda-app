import Navbar from "../components/Navbar";

const medicines = [
  "Ashwagandha",
  "Triphala",
  "Tulsi",
  "Chyawanprash",
  "Giloy",
  "Amla Juice",
];

const Medicine = () => {
  return (
    <div className="min-h-screen bg-[#F7F8F2]">
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 py-8">

        <h1 className="text-3xl font-bold">
          Ayurvedic Medicines
        </h1>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">

          {medicines.map((medicine) => (
            <div
              key={medicine}
              className="bg-white rounded-3xl p-6 shadow-sm hover:shadow-lg"
            >
              <h2 className="text-xl font-semibold">
                {medicine}
              </h2>

              <p className="text-gray-500 mt-2">
                Herbal medicine for daily wellness.
              </p>

              <button className="mt-6 w-full bg-green-600 text-white py-3 rounded-xl">
                Order Now
              </button>
            </div>
          ))}

        </div>

      </div>
    </div>
  );
};

export default Medicine;