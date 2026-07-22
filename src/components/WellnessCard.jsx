const WellnessScore = () => {
  return (
    <div className="bg-white rounded-3xl p-6 shadow-sm">

      <h2 className="text-xl font-semibold text-gray-800">
        Daily Wellness Score
      </h2>

      <div className="mt-6 flex items-center justify-between">

        <div>

          <h1 className="text-5xl font-bold text-green-700">
            82%
          </h1>

          <p className="text-gray-500 mt-2">
            You're doing great today!
          </p>

        </div>

        <div className="w-28 h-28 rounded-full border-8 border-green-500 flex items-center justify-center">

          <span className="text-2xl font-bold">
            82
          </span>

        </div>

      </div>

      <div className="mt-6">

        <div className="flex justify-between mb-2">
          <span>Today's Progress</span>
          <span>82%</span>
        </div>

        <div className="w-full h-3 rounded-full bg-gray-200">

          <div className="h-3 rounded-full bg-green-600 w-[82%]"></div>

        </div>

      </div>

    </div>
  );
};

export default WellnessScore;