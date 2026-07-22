const ProgressTracker = () => {
  return (
    <div className="bg-white rounded-3xl p-6 shadow-sm">

      <h2 className="text-xl font-semibold">
        Weekly Progress
      </h2>

      <div className="mt-6">

        <div className="mb-5">
          <div className="flex justify-between">
            <span>Yoga</span>
            <span>90%</span>
          </div>

          <div className="bg-gray-200 h-2 rounded-full mt-2">
            <div className="bg-green-600 h-2 rounded-full w-[90%]"></div>
          </div>
        </div>

        <div className="mb-5">
          <div className="flex justify-between">
            <span>Diet</span>
            <span>80%</span>
          </div>

          <div className="bg-gray-200 h-2 rounded-full mt-2">
            <div className="bg-green-600 h-2 rounded-full w-[80%]"></div>
          </div>
        </div>

        <div>
          <div className="flex justify-between">
            <span>Medicine</span>
            <span>100%</span>
          </div>

          <div className="bg-gray-200 h-2 rounded-full mt-2">
            <div className="bg-green-600 h-2 rounded-full w-full"></div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ProgressTracker;