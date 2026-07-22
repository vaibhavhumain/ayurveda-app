const notifications = [
  "Medicine reminder at 9:00 AM",
  "Yoga session at 6:00 PM",
  "Doctor consultation tomorrow",
];

const Notifications = () => {
  return (
    <div className="bg-white rounded-3xl p-6 shadow-sm">

      <h2 className="text-xl font-semibold mb-5">
        Notifications
      </h2>

      <div className="space-y-4">

        {notifications.map((item, index) => (
          <div
            key={index}
            className="bg-green-50 rounded-xl p-4"
          >
            {item}
          </div>
        ))}

      </div>

    </div>
  );
};

export default Notifications;