import { useRef } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import useUser from "../../hooks/useUser";
import awardImage from "../../assets/AWARD ICON.png";

const Certificate = () => {
  const [singleUser] = useUser();
  const componentRef = useRef<HTMLDivElement | null>(null);

  const generatePDF = () => {
    const element = componentRef.current;
    if (!element) return;

    html2canvas(element, {
      scale: 1.2,
      backgroundColor: "#ffffff",
      useCORS: true,
    }).then((canvas) => {
      const pdf = new jsPDF("portrait", "mm", "a4");

      const imgWidth = 210;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;

      pdf.addImage(
        canvas.toDataURL("image/jpeg", 0.8),
        "JPEG",
        0,
        0,
        imgWidth,
        imgHeight,
      );

      pdf.save(`${singleUser?.name}_Certificate.pdf`);
    });
  };

  const formattedDate = new Date().toLocaleDateString("en-US");

  return (
    <div className="max-w-screen-xl mx-auto py-8 text-center">
      {/* A4 */}
      <div
        ref={componentRef}
        className="mx-auto w-[210mm] p-6 shadow-xl bg-white rounded-xl"
      >
        {/* Border */}
        <div className="w-full h-full border-[6px] border-amber-600">
          {/* Content */}
          <div className="h-full px-14 py-10 flex flex-col justify-between">
            {/* Header */}
            <div className="text-center space-y-3">
              <img
                src={awardImage}
                alt="Award"
                className="w-12 h-12 mx-auto opacity-80"
              />

              <h1 className="text-5xl font-bold text-amber-600 fontYellowtail">
                Certificate of Completion
              </h1>
            </div>

            {/* Main Content */}
            <div className="text-center mt-6 space-y-2">
              <p className="text-base text-gray-700">
                This is proudly presented to
              </p>

              <h2 className="text-5xl font-bold text-gray-800 fontLobster leading-tight">
                {singleUser?.name}
              </h2>

              <p className="text-base text-gray-700">
                in recognition of successfully completing the
              </p>

              <h3 className="text-3xl font-bold text-teal-600">
                English Basic Conversation Course
              </h3>

              {/* 🔥 Added lines to fill height naturally */}
              <p className="text-sm text-gray-600">
                conducted by English Hive with structured learning modules
              </p>

              <p className="text-sm text-gray-600">
                demonstrating consistency, communication skills, and dedication
              </p>

              <p className="text-sm italic text-gray-600">
                awarded in appreciation of sincere effort and progress
              </p>
            </div>

            {/* Footer */}
            <div className="flex justify-between items-end px-8 mt-8">
              {/* Date */}
              <div className="text-left">
                <div className="pb-1">
                  <p className="text-sm font-semibold text-gray-800">
                    {formattedDate}
                  </p>
                </div>
                <div className="w-36 border-t border-gray-500 mt-2"></div>
                <p className="text-xs text-gray-600 mt-1">Date</p>
              </div>

              {/* Signature */}
              <div className="text-right">
                <div className="pb-1">
                  <p className="text-2xl fontLobster text-teal-600 leading-none">
                    Mostakim
                  </p>
                </div>
                <div className="w-36 border-t border-gray-500 mt-2 ml-auto"></div>
                <p className="text-xs text-gray-600 mt-1">
                  Founder, English Hive
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Button */}
      <div className="mt-10 flex justify-center">
        <button
          onClick={generatePDF}
          className="defaultBtn"
        >
          Download Certificate
        </button>
      </div>
    </div>
  );
};

export default Certificate;
