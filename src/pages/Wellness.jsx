import Navbar from "../components/Navbar";
import WellnessCard from "../components/WellnessCard";

const Wellness = () => {
  return (
    <div className="min-h-screen bg-[#F7F8F2]">
      <Navbar />

      <div className="max-w-6xl mx-auto px-6 py-8">

        <h1 className="text-3xl font-bold">
          Wellness Dashboard
        </h1>

        <div className="mt-8">
          <WellnessCard />
        </div>

      </div>
    </div>
  );
};

export default Wellness;