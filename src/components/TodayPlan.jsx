import {
  FaCapsules,
  FaDumbbell,
  FaAppleAlt,
} from "react-icons/fa";
import { FaGlassWater } from "react-icons/fa6";

const plans = [
  {
    icon: <FaCapsules />,
    title: "Medicine",
    time: "9:00 AM",
  },
  {
    icon: <FaDumbbell />,
    title: "Morning Yoga",
    time: "20 Minutes",
  },
  {
    icon: <FaAppleAlt />,
    title: "Healthy Breakfast",
    time: "8:30 AM",
  },
  {
    icon: <FaGlassWater />,
    title: "Drink Water",
    time: "8 Glasses",
  },
];

const TodayPlan = () => {
  return (
    <div className="bg-white rounded-3xl p-6 shadow-sm">

      <h2 className="text-xl font-semibold mb-5">
        Today's Health Plan
      </h2>

      <div className="space-y-4">

        {plans.map((plan) => (
          <div
            key={plan.title}
            className="flex justify-between items-center bg-green-50 rounded-xl p-4"
          >

            <div className="flex items-center gap-4">

              <div className="text-green-700 text-xl">
                {plan.icon}
              </div>

              <div>

                <h3 className="font-semibold">
                  {plan.title}
                </h3>

                <p className="text-gray-500 text-sm">
                  {plan.time}
                </p>

              </div>

            </div>

            <button className="bg-green-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-green-700">
              Done
            </button>

          </div>
        ))}

      </div>

    </div>
  );
};

export default TodayPlan;