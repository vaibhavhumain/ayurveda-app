import { Link } from "react-router-dom";
import {
  FaUserDoctor,
  FaCapsules,
  FaDumbbell,
} from "react-icons/fa6";
import { FaAppleAlt, FaHeartbeat } from "react-icons/fa";

const actions = [
  {
    title: "Doctor",
    subtitle: "Book Consultation",
    icon: <FaUserDoctor size={28} />,
    path: "/doctor",
    color: "bg-green-100 text-green-700",
  },
  {
    title: "Medicine",
    subtitle: "Order Medicines",
    icon: <FaCapsules size={28} />,
    path: "/medicine",
    color: "bg-orange-100 text-orange-600",
  },
  {
    title: "Yoga",
    subtitle: "Start Session",
    icon: <FaDumbbell size={28} />,
    path: "/yoga",
    color: "bg-purple-100 text-purple-700",
  },
  {
    title: "Diet",
    subtitle: "View Plan",
    icon: <FaAppleAlt size={28} />,
    path: "/diet",
    color: "bg-red-100 text-red-500",
  },
  {
    title: "Wellness",
    subtitle: "Track Health",
    icon: <FaHeartbeat size={28} />,
    path: "/wellness",
    color: "bg-blue-100 text-blue-600",
  },
];

const QuickActions = () => {
  return (
    <div className="mt-10">
      <h2 className="text-2xl font-semibold mb-5">
        Quick Services
      </h2>

      <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-5">
        {actions.map((item) => (
          <Link
            key={item.title}
            to={item.path}
            className="bg-white rounded-3xl shadow-sm hover:shadow-xl transition p-6"
          >
            <div
              className={`w-14 h-14 rounded-2xl flex items-center justify-center ${item.color}`}
            >
              {item.icon}
            </div>

            <h3 className="font-semibold text-lg mt-5">
              {item.title}
            </h3>

            <p className="text-sm text-gray-500 mt-2">
              {item.subtitle}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default QuickActions;