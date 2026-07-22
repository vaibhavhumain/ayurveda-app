import Navbar from "../components/Navbar";

const Diet = () => {
  return (
    <div className="min-h-screen bg-[#F7F8F2]">
      <Navbar />

      <div className="max-w-5xl mx-auto px-6 py-8">

        <h1 className="text-3xl font-bold">
          Personalized Diet Plan
        </h1>

        <div className="bg-white rounded-3xl shadow-sm p-6 mt-8">

          <h2 className="font-semibold text-xl">
            Today's Meals
          </h2>

          <ul className="mt-6 space-y-4">
            <li>🥣 Breakfast - Oats & Fruits</li>
            <li>🍛 Lunch - Dal, Rice & Salad</li>
            <li>🥗 Dinner - Vegetable Soup</li>
          </ul>

        </div>

      </div>
    </div>
  );
};

export default Diet;