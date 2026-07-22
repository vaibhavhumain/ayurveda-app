import Navbar from "../components/Navbar";
import WelcomeCard from "../components/WelcomeCard";
import SearchBar from "../components/SearchBar";
import QuickActions from "../components/QuickActions";
import WellnessCard from "../components/WellnessCard";

const Home = () => {
  return (
    <div className="min-h-screen bg-[#F7F8F2]">
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 py-8">

        <WelcomeCard />

        <SearchBar />

        <QuickActions />

        <div className="mt-10">
          <WellnessCard />
        </div>

      </div>
    </div>
  );
};

export default Home;