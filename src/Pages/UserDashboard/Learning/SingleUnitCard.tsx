import { Link } from "react-router-dom";
import cardBg from "./../../../assets/learningCardBg2.svg";
import { FaArrowRight } from "react-icons/fa";

const SingleUnitCard = ({ singleUnit, singleUser }: any) => {
  const { _id, unit, topic, points, lessons } = singleUnit;
  // Convert Bengali numerals to English numerals
  const bengaliToEnglishMap: { [key: string]: string } = {
    "০": "0",
    "১": "1",
    "২": "2",
    "৩": "3",
    "৪": "4",
    "৫": "5",
    "৬": "6",
    "৭": "7",
    "৮": "8",
    "৯": "9",
  };

  const convertBengaliToEnglish = (num: string): string =>
    num
      .split("")
      .map((digit) => bengaliToEnglishMap[digit] || digit)
      .join("");

  // Convert unit number to English in case it's Bengali
  const unitInEnglish = convertBengaliToEnglish(unit);
  const completedCount =
    singleUser?.completedLessons?.[unitInEnglish]?.length || 0;

  const totalLessons = lessons?.length || 1;
  const progressPercentage = (completedCount / totalLessons) * 100;
  const progressInEnglish = Math.round(progressPercentage).toString();

  return (
    <div
      className="w-full rounded-md p-6 text-gray-300 relative flex flex-col opacity-100"
      style={{
        backgroundImage: `url(${cardBg})`,
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
      }}
    >
      <h1 className="text-2xl font-bold mb-2">{unit}</h1>
      <h4 className="text-xl font-semibold">{topic}</h4>
      <div className="flex-grow"></div>

      {/* i want to take this div in the bottom of this div */}
      <div className="downDiv">
        <div className="flex gap-8 text-base my-2">
          <p>পাঠ: {lessons.length}</p>
          <p>পয়েন্টস: {points}</p>
        </div>
        {/* progress bar  */}
        <div className="flex flex-col gap-3">
          <h3 className="font-semibold">আপনার অগ্রগতি:</h3>
          <div className="mt-1">
            <div className="relative">
              <div className="h-6 bg-gray-200 w-full rounded-full">
                <p
                  style={{ width: `${progressInEnglish}%` }}
                  className={`h-full bg-teal-500 text-center rounded-full ${
                    progressInEnglish === "0" ? "text-black ml-2" : "text-white"
                  }`}
                >
                  {progressInEnglish}%
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="flex justify-center mt-8">
          <Link to={`/user-dashboard/learning/${_id}`}>
            <button className={"defaultBtn flex items-center gap-2"}>
              শুরু করুন
              <FaArrowRight style={{ fontSize: "16px" }} />
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default SingleUnitCard;
