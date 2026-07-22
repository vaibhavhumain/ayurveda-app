import Navbar from "../components/Navbar";

const Profile = () => {
  return (
    <div className="min-h-screen bg-[#F7F8F2]">
      <Navbar />

      <div className="max-w-4xl mx-auto px-6 py-8">

        <div className="bg-white rounded-3xl shadow-sm p-8">

          <div className="flex flex-col items-center">

            <img
              src="https://ui-avatars.com/api/?name=Vaibhav"
              alt="Profile"
              className="w-28 h-28 rounded-full"
            />

            <h2 className="text-2xl font-bold mt-5">
              Vaibhav
            </h2>

            <p className="text-gray-500">
              Wellness Member
            </p>

          </div>

          <div className="grid md:grid-cols-2 gap-6 mt-10">

            <div className="bg-green-50 rounded-2xl p-5">
              <h3 className="font-semibold">Body Type</h3>
              <p>Vata</p>
            </div>

            <div className="bg-green-50 rounded-2xl p-5">
              <h3 className="font-semibold">Goals</h3>
              <p>Healthy Lifestyle</p>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};

export default Profile;