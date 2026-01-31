import React, { useContext, useState } from "react";
import "./Profile.css";
import { FaCoins, FaEdit, FaUserAlt } from "react-icons/fa";
import { Helmet } from "react-helmet-async";
import ProfileEditModal from "./ProfileEditModal";
import useUser from "../../../hooks/useUser";
import { Link } from "react-router-dom";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import toast from "react-hot-toast";
import { AuthContext } from "../../../Providers/AuthProvider";
import { ImLocation2 } from "react-icons/im";
import { BsTelephone } from "react-icons/bs";
import { MdEmail } from "react-icons/md";
import { FieldValues, SubmitHandler } from "react-hook-form";
import useLearnData from "../../../hooks/useLearnData/useLearnData";

interface Profile {
  _id: string;
  name: string;
  rating: number;
  details: string;
  description: string;
  passion: string;
  location: string;
  joiningDate: Date;
  email: string;
  phoneNumber: string;
  score: number;
  image: string;
  role: string;
  state: string;
  birthday: string;
  gender: string;
}

const Profile: React.FC = () => {
  const { user }: any = useContext(AuthContext);
  const [axiosSecure] = useAxiosSecure();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [singleUser, , refetch] = useUser();
  const [allLearnData] = useLearnData();

  // Calculate overall progress
  const totalLessons = allLearnData.reduce(
    (sum: number, unit: any) => sum + unit.lessons.length,
    0,
  );
  const totalCompleted = Object.values(
    singleUser?.completedLessons || {},
  ).reduce<number>((sum, lessons) => {
    return sum + (Array.isArray(lessons) ? lessons.length : 0);
  }, 0);

  const overallProgress =
    totalLessons > 0 ? Math.round((totalCompleted / totalLessons) * 100) : 0;
  const isEligibleForCertificate = overallProgress === 100;

  const handleEditButtonClick = () => {
    setIsModalOpen(true);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
  };

  const handleModalSubmit: SubmitHandler<FieldValues> = async (data) => {
    const formData = new FormData();
    formData.append("image", data.image[0]);

    const url = `https://api.imgbb.com/1/upload?key=${
      import.meta.env.VITE_IMGBB_API_KEY
    }`;

    try {
      const response = await fetch(url, {
        method: "POST",
        body: formData,
      });
      const result = await response.json();
      const imageUrl = result?.data?.display_url;

      const updatedData = {
        name: data.name,
        bio: data.bio,
        birthday: data.birthday,
        address: data.address,
        phoneNumber: data.phoneNumber,
        gender: data.gender,
        image: imageUrl,
      };

      const updateResponse = await axiosSecure.patch(
        `/users/update-user/${user?.email}`,
        { updatedData },
      );

      if (updateResponse.data.modifiedCount > 0) {
        toast.success("Profile updated successfully!");
        refetch();
        handleModalClose();
      } else {
        toast.error("Failed to update profile");
      }
    } catch (error) {
      toast.error("Error updating user profile");
      console.error("Error updating user profile:", error);
    }
  };

  const InfoCard = ({
    label,
    value,
    gradientClass,
    icon,
    link,
  }: {
    label: string;
    value: string | number;
    gradientClass: string;
    icon?: React.ReactNode;
    link?: string;
  }) => (
    <div className="flex items-center justify-between p-4 rounded-xl bg-gradient-to-r from-gray-50 to-gray-100 hover:shadow-md transition-all duration-300 border border-gray-200">
      <div className="flex items-center gap-3">
        <p className="text-base font-semibold text-gray-700 flex items-center gap-2">
          {label}
          {icon && <span className="text-lg">{icon}</span>}
        </p>
      </div>
      {link ? (
        <Link to={link}>
          <button
            className={`${gradientClass} text-white font-semibold px-4 py-2 rounded-lg hover:shadow-lg transition-all duration-300 text-sm whitespace-nowrap`}
          >
            {value}
          </button>
        </Link>
      ) : (
        <p className="text-sm md:text-base font-bold text-gray-800">{value}</p>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 px-4 py-8 md:px-20 md:py-16">
      <Helmet>
        <title>Profile | English Hive</title>
      </Helmet>

      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent mb-2">
          আপনার প্রোফাইল
        </h1>
        <p className="text-gray-600 text-lg">
          আপনার শেখার যাত্রা ট্র্যাক করুন এবং অর্জন উদযাপন করুন
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 mt-8">
        {/* Left Side - Profile Card */}
        <div className="w-full lg:w-2/5">
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-shadow duration-300">
            {/* Profile Header Background */}
            <div className="h-32 bg-gradient-to-r from-teal-500 via-cyan-500 to-blue-500"></div>

            <div className="flex flex-col items-center px-6 pb-6 -mt-16 relative z-10">
              <img
                src={singleUser?.image}
                alt="Profile Picture"
                className="w-40 h-40 rounded-full object-cover shadow-xl border-4 border-white mb-4"
              />
            </div>

            <div className="px-6 py-4 text-center">
              <div className="flex justify-between items-center gap-4 mb-4">
                <div className="flex-1">
                  <h2 className="text-3xl font-bold text-gray-800">
                    {singleUser?.name || "ব্যবহারকারী"}
                  </h2>
                  <p className="text-gray-600 text-sm mt-1 leading-relaxed">
                    {singleUser?.bio || "আপনার জীবনী এখানে যোগ করুন"}
                  </p>
                </div>
                <button
                  className="p-3 hover:bg-teal-100 rounded-full transition-colors duration-200 group"
                  onClick={handleEditButtonClick}
                  aria-label="Edit profile"
                >
                  <FaEdit className="text-2xl text-teal-600 hover:text-teal-700" />
                </button>
              </div>

              <div className="space-y-3 mt-8">
                <div className="flex items-center gap-3 text-gray-700 bg-gray-50 p-3 rounded-lg">
                  <BsTelephone className="text-teal-600 text-lg flex-shrink-0" />
                  <span className="break-all text-sm font-medium">
                    {singleUser?.phoneNumber || "যোগ করা হয়নি"}
                  </span>
                </div>
                <div className="flex items-center gap-3 text-gray-700 bg-gray-50 p-3 rounded-lg">
                  <MdEmail className="text-teal-600 text-lg flex-shrink-0" />
                  <span className="break-all text-sm font-medium">
                    {singleUser?.email}
                  </span>
                </div>
                <div className="flex items-center gap-3 text-gray-700 bg-gray-50 p-3 rounded-lg">
                  <ImLocation2 className="text-teal-600 text-lg flex-shrink-0" />
                  <span className="text-sm font-medium">
                    {singleUser?.address || "যোগ করা হয়নি"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Info Cards */}
        <div className="w-full lg:w-3/5 space-y-6">
          {/* Main Info Card */}
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
            <div className="bg-gradient-to-r from-teal-500 to-cyan-500 px-6 py-4">
              <h3 className="text-xl font-bold text-white">
                📊 আপনার কার্যকলাপ
              </h3>
            </div>
            <div className="p-6 space-y-4">
              <InfoCard
                label="💳 পেমেন্ট ইতিহাস"
                value="দেখুন"
                gradientClass="bg-gradient-to-r from-orange-500 to-pink-500"
                link="/user-dashboard/userPaymentData"
              />
              <InfoCard
                label="📚 আমার বই"
                value="দেখুন"
                gradientClass="bg-gradient-to-r from-cyan-500 to-green-500"
                link="/user-dashboard/bought-books"
              />
              <InfoCard
                label="🪙 মোট কয়েন"
                value={singleUser?.score || 0}
                gradientClass="bg-gradient-to-r from-purple-500 to-teal-500"
                icon={<FaCoins className="text-yellow-400" />}
              />
              <InfoCard
                label="👤 আপনার ভূমিকা"
                value={singleUser?.role?.toUpperCase() || "USER"}
                gradientClass="bg-gradient-to-r from-red-500 to-yellow-500"
                icon={<FaUserAlt className="text-green-400" />}
              />
            </div>
          </div>

          {/* Personal Info Card */}
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
            <div className="bg-gradient-to-r from-emerald-500 to-teal-500 px-6 py-4">
              <h3 className="text-xl font-bold text-white">
                ℹ️ ব্যক্তিগত তথ্য
              </h3>
            </div>
            <div className="p-6 space-y-4">
              <InfoCard
                label="🎂 জন্মদিন"
                value={singleUser?.birthday || "সেট নয়"}
                gradientClass="bg-gradient-to-r from-orange-500 to-lime-500"
              />
              <InfoCard
                label="⚧️ লিঙ্গ"
                value={singleUser?.gender || "নির্দিষ্ট নয়"}
                gradientClass="bg-gradient-to-r from-emerald-500 to-purple-500"
              />
            </div>
          </div>

          {/* Overall Learning Progress Card */}
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
            <div className="bg-gradient-to-r from-yellow-500 to-orange-500 px-6 py-4">
              <h3 className="text-xl font-bold text-white">
                🏆 সামগ্রিক অগ্রগতি
              </h3>
            </div>
            <div className="p-6">
              <div className="space-y-5">
                <div className="flex justify-between items-center">
                  <p className="text-sm font-semibold text-gray-700">
                    শেখার অগ্রগতি
                  </p>
                  <p className="text-3xl font-bold bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent">
                    {overallProgress}%
                  </p>
                </div>
                <div className="w-full bg-gray-300 rounded-full h-8 overflow-hidden shadow-md">
                  <div
                    style={{ width: `${overallProgress}%` }}
                    className="h-full bg-gradient-to-r from-teal-500 via-cyan-500 to-green-500 rounded-full transition-all duration-500 flex items-center justify-end pr-2 shadow-lg"
                  >
                    {overallProgress > 15 && (
                      <span className="text-xs font-bold text-white drop-shadow-lg">
                        {overallProgress}%
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex justify-between text-xs text-gray-600 bg-gray-50 p-3 rounded-lg">
                  <span className="font-semibold">
                    ✅ {totalCompleted} পাঠ সম্পন্ন
                  </span>
                  <span className="font-semibold">
                    📖 মোট {totalLessons} পাঠ
                  </span>
                </div>
              </div>

              {/* Certificate Section */}
              <div className="mt-8 pt-6 border-t-2 border-gray-200">
                {isEligibleForCertificate ? (
                  <div>
                    <div className="bg-gradient-to-r from-yellow-100 to-orange-100 border-2 border-yellow-400 rounded-lg p-4 mb-4">
                      <p className="text-center text-yellow-900 font-bold text-sm">
                        🎉 অভিনন্দন! আপনি সার্টিফিকেটের জন্য যোগ্য!
                      </p>
                    </div>
                    <Link to={"/certificate"}>
                      <button className="w-full bg-gradient-to-r from-yellow-400 via-orange-400 to-yellow-500 text-white font-bold py-4 px-4 rounded-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 text-lg">
                        🎓 আপনার সার্টিফিকেট ডাউনলোড করুন
                      </button>
                    </Link>
                  </div>
                ) : (
                  <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-lg">
                    <p className="text-sm text-blue-900 font-semibold mb-2">
                      📌 আর একটু বাকি!
                    </p>
                    <p className="text-sm text-blue-800">
                      সার্টিফিকেটের জন্য আরও{" "}
                      <span className="font-bold text-lg text-blue-600">
                        {100 - overallProgress}%
                      </span>{" "}
                      অগ্রগতি প্রয়োজন।
                    </p>
                    <p className="text-xs text-blue-600 mt-2">
                      আপনি পারবেন! শেখা চালিয়ে যান এবং আপনার লক্ষ্য অর্জন করুন!
                      💪
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modal */}
      <ProfileEditModal
        singleUser={singleUser}
        isOpen={isModalOpen}
        onClose={handleModalClose}
        onSubmit={handleModalSubmit}
      />
    </div>
  );
};

export default Profile;
