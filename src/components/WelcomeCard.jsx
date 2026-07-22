import { FaHeart } from "react-icons/fa";

const WelcomeCard = () => {
  const hour = new Date().getHours();

  let greeting = "Good Morning";

  if (hour >= 12 && hour < 17) {
    greeting = "Good Afternoon";
  } else if (hour >= 17) {
    greeting = "Good Evening";
  }

  return (
    <div className="bg-gradient-to-r from-green-700 to-green-500 rounded-3xl p-8 text-white shadow-lg">

      <div className="flex justify-between items-center">

        <div>

          <p className="text-lg">{greeting},</p>

          <h2 className="text-3xl font-bold mt-1">
            Vanisha 
          </h2>

          <p className="mt-3 text-green-100">
            Welcome back! Take one small step today towards a healthier life.
          </p>

        </div>

        <div className="hidden md:flex w-20 h-20 rounded-full bg-white/20 items-center justify-center">

          <FaHeart className="text-4xl text-white" />

        </div>

      </div>

      <div className="mt-8 grid grid-cols-3 gap-4">

        <div className="bg-white/20 rounded-2xl p-4">
          <p className="text-sm">Wellness Score</p>
          <h3 className="text-2xl font-bold mt-1">82%</h3>
        </div>

        <div className="bg-white/20 rounded-2xl p-4">
          <p className="text-sm">Current Streak</p>
          <h3 className="text-2xl font-bold mt-1">7 Days</h3>
        </div>

        <div className="bg-white/20 rounded-2xl p-4">
          <p className="text-sm">Today's Goal</p>
          <h3 className="text-lg font-semibold mt-1">
            Stay Hydrated
          </h3>
        </div>

      </div>

      <div className="mt-6 border-l-4 border-green-200 pl-4 italic text-green-100">
        “A healthy outside starts from the inside.”
      </div>

    </div>
  );
};

export default WelcomeCard;