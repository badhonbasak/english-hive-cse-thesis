import { useState } from "react";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import useLearnData from "../../../hooks/useLearnData/useLearnData";
import Swal from "sweetalert2";
import { Helmet } from "react-helmet-async";
import SectionTitle from "../../../Components/SectionTitle/SectionTitle";
import { FaPlus, FaTrash, FaEye, FaEyeSlash } from "react-icons/fa";

interface Quiz {
  question: string;
  options: string[];
  correctAnswer: string;
}

interface Lesson {
  lessonNumber: string;
  lessonTitle: string;
  points: string;
  quiz: Quiz[];
}

interface FormData {
  unit: string;
  topic: string;
  lessons: Lesson[];
}

function AddUnit() {
  const [axiosSecure] = useAxiosSecure();
  const [formData, setFormData] = useState<FormData>({
    unit: "",
    topic: "",
    lessons: [
      {
        lessonNumber: "",
        lessonTitle: "",
        points: "",
        quiz: [
          {
            question: "",
            options: ["", "", "", ""],
            correctAnswer: "",
          },
        ],
      },
    ],
  });

  const [isLoading, setIsLoading] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [errors, setErrors] = useState<any>({});
  const [, , refetch] = useLearnData();

  // Validation function
  const validateForm = (): boolean => {
    const newErrors: any = {};

    if (!formData.unit.trim()) newErrors.unit = "Unit name is required";
    if (!formData.topic.trim()) newErrors.topic = "Topic is required";
    if (formData.lessons.length === 0)
      newErrors.lessons = "At least one lesson is required";

    formData.lessons.forEach((lesson, idx) => {
      if (!lesson.lessonNumber.trim())
        newErrors[`lesson_${idx}_number`] = "Lesson number is required";
      if (!lesson.lessonTitle.trim())
        newErrors[`lesson_${idx}_title`] = "Lesson title is required";
      if (!lesson.points.trim())
        newErrors[`lesson_${idx}_points`] = "Points are required";

      lesson.quiz.forEach((quiz, qIdx) => {
        if (!quiz.question.trim())
          newErrors[`quiz_${idx}_${qIdx}_question`] = "Question is required";
        if (quiz.options.some((opt) => !opt.trim())) {
          newErrors[`quiz_${idx}_${qIdx}_options`] =
            "All options must be filled";
        }
        if (!quiz.correctAnswer.trim()) {
          newErrors[`quiz_${idx}_${qIdx}_answer`] =
            "Correct answer is required";
        }
        if (!quiz.options.includes(quiz.correctAnswer)) {
          newErrors[`quiz_${idx}_${qIdx}_match`] =
            "Correct answer must match one of the options";
        }
      });
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      Swal.fire({
        icon: "error",
        title: "Validation Error",
        text: "Please fill in all required fields correctly!",
      });
      return;
    }

    setIsLoading(true);
    try {
      const response = await axiosSecure.post("/learning-questions/questions", {
        unit: formData.unit,
        topic: formData.topic,
        totalLessons: formData.lessons.length,
        lessons: formData.lessons,
      });

      // ✅ Check for any 2xx success status (200, 201, 204, etc.)
      if (response.status >= 200 && response.status < 300) {
        refetch();
        Swal.fire({
          position: "top-end",
          icon: "success",
          title: "Success!",
          text: "Unit added successfully 🎉",
          showConfirmButton: false,
          timer: 1500,
        });

        // Reset form
        setFormData({
          unit: "",
          topic: "",
          lessons: [
            {
              lessonNumber: "",
              lessonTitle: "",
              points: "",
              quiz: [
                {
                  question: "",
                  options: ["", "", "", ""],
                  correctAnswer: "",
                },
              ],
            },
          ],
        });
        setErrors({});
      } else {
        // Handle unexpected success status codes
        throw new Error(`Unexpected status code: ${response.status}`);
      }
    } catch (error: any) {
      console.error("Error Details:", {
        message: error?.message,
        response: error?.response,
        status: error?.response?.status,
        data: error?.response?.data
      });
      
      Swal.fire({
        icon: "error",
        title: "Error",
        text: error?.response?.data?.message || "Failed to add unit. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const updateLesson = (
    lessonIndex: number,
    field: keyof Lesson,
    value: any
  ) => {
    const newFormData = { ...formData };
    newFormData.lessons[lessonIndex] = {
      ...newFormData.lessons[lessonIndex],
      [field]: value,
    };
    setFormData(newFormData);
  };

  const updateQuiz = (
    lessonIndex: number,
    quizIndex: number,
    field: keyof Quiz,
    value: any
  ) => {
    const newFormData = { ...formData };
    newFormData.lessons[lessonIndex].quiz[quizIndex] = {
      ...newFormData.lessons[lessonIndex].quiz[quizIndex],
      [field]: value,
    };
    setFormData(newFormData);
  };

  const updateOption = (
    lessonIndex: number,
    quizIndex: number,
    optionIndex: number,
    value: string
  ) => {
    const newFormData = { ...formData };
    newFormData.lessons[lessonIndex].quiz[quizIndex].options[optionIndex] =
      value;
    setFormData(newFormData);
  };

  const addLesson = () => {
    const newFormData = { ...formData };
    newFormData.lessons.push({
      lessonNumber: "",
      lessonTitle: "",
      points: "",
      quiz: [
        {
          question: "",
          options: ["", "", "", ""],
          correctAnswer: "",
        },
      ],
    });
    setFormData(newFormData);
  };

  const removeLesson = (lessonIndex: number) => {
    if (formData.lessons.length <= 1) {
      Swal.fire("Error", "At least one lesson is required!", "error");
      return;
    }
    Swal.fire({
      title: "Delete Lesson?",
      text: "Are you sure you want to delete this lesson?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#359fac",
      cancelButtonColor: "#d33",
      confirmButtonText: "Delete",
    }).then((result) => {
      if (result.isConfirmed) {
        const newFormData = { ...formData };
        newFormData.lessons.splice(lessonIndex, 1);
        setFormData(newFormData);
        Swal.fire("Deleted!", "Lesson removed successfully.", "success");
      }
    });
  };

  const addQuiz = (lessonIndex: number) => {
    const newFormData = { ...formData };
    newFormData.lessons[lessonIndex].quiz.push({
      question: "",
      options: ["", "", "", ""],
      correctAnswer: "",
    });
    setFormData(newFormData);
  };

  const removeQuiz = (lessonIndex: number, quizIndex: number) => {
    if (formData.lessons[lessonIndex].quiz.length <= 1) {
      Swal.fire("Error", "At least one quiz per lesson is required!", "error");
      return;
    }
    Swal.fire({
      title: "Delete Quiz?",
      text: "Are you sure you want to delete this quiz?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#359fac",
      cancelButtonColor: "#d33",
      confirmButtonText: "Delete",
    }).then((result) => {
      if (result.isConfirmed) {
        const newFormData = { ...formData };
        newFormData.lessons[lessonIndex].quiz.splice(quizIndex, 1);
        setFormData(newFormData);
        Swal.fire("Deleted!", "Quiz removed successfully.", "success");
      }
    });
  };

  const addOption = (lessonIndex: number, quizIndex: number) => {
    if (formData.lessons[lessonIndex].quiz[quizIndex].options.length >= 6) {
      Swal.fire("Error", "Maximum 6 options allowed!", "error");
      return;
    }
    const newFormData = { ...formData };
    newFormData.lessons[lessonIndex].quiz[quizIndex].options.push("");
    setFormData(newFormData);
  };

  const removeOption = (
    lessonIndex: number,
    quizIndex: number,
    optionIndex: number
  ) => {
    if (formData.lessons[lessonIndex].quiz[quizIndex].options.length <= 2) {
      Swal.fire("Error", "Minimum 2 options required!", "error");
      return;
    }
    const newFormData = { ...formData };
    newFormData.lessons[lessonIndex].quiz[quizIndex].options.splice(
      optionIndex,
      1
    );
    setFormData(newFormData);
  };

  const totalQuizzes = formData.lessons.reduce(
    (sum, lesson) => sum + lesson.quiz.length,
    0
  );
  const totalOptions = formData.lessons.reduce(
    (sum, lesson) =>
      sum + lesson.quiz.reduce((qSum, quiz) => qSum + quiz.options.length, 0),
    0
  );

  const inputClass = (errorKey: string) =>
    `input input-bordered w-full px-4 py-2 rounded-lg transition-all ${
      errors[errorKey]
        ? "border-red-500 focus:border-red-500 bg-red-50"
        : "border-gray-300 focus:border-[#359fac]"
    }`;

  const labelClass = "block text-sm font-semibold text-gray-700 mb-2";

  return (
    <>
      <Helmet>
        <title>Add Units | Admin dashboard | English Hive</title>
      </Helmet>

      <div
        className="min-h-screen px-4 py-8 md:px-8 lg:px-20 md:py-12"
        style={{ backgroundColor: "#f5f9f8" }}
      >
        <SectionTitle titleLetter="Add " titleWord="Units"></SectionTitle>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-10 mb-8">
          <div
            className="bg-white rounded-2xl shadow-lg p-6 border-l-4"
            style={{ borderColor: "#359fac" }}
          >
            <p className="text-gray-500 text-sm font-medium">Lessons</p>
            <p className="text-3xl font-bold text-gray-800 mt-1">
              {formData.lessons.length}
            </p>
          </div>
          <div
            className="bg-white rounded-2xl shadow-lg p-6 border-l-4"
            style={{ borderColor: "#95d3a2" }}
          >
            <p className="text-gray-500 text-sm font-medium">Total Quizzes</p>
            <p className="text-3xl font-bold text-gray-800 mt-1">
              {totalQuizzes}
            </p>
          </div>
          <div
            className="bg-white rounded-2xl shadow-lg p-6 border-l-4"
            style={{ borderColor: "#359fac" }}
          >
            <p className="text-gray-500 text-sm font-medium">Total Options</p>
            <p className="text-3xl font-bold text-gray-800 mt-1">
              {totalOptions}
            </p>
          </div>
          <div
            className="bg-white rounded-2xl shadow-lg p-6 border-l-4"
            style={{ borderColor: "#95d3a2" }}
          >
            <p className="text-gray-500 text-sm font-medium">Unit Name</p>
            <p className="text-xl font-bold text-gray-800 mt-1">
              {formData.unit || "Not set"}
            </p>
          </div>
        </div>

        {/* Main Form Card */}
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
          <div
            className="p-8 text-white"
            style={{ backgroundColor: "#359fac" }}
          >
            <h2 className="text-2xl font-bold">Create New Unit</h2>
            <p className="mt-2 opacity-90">
              Fill in the details to create a complete learning unit
            </p>
          </div>

          <form onSubmit={handleSubmit} className="p-8 space-y-8">
            {/* Unit Info Section */}
            <div
              className="rounded-2xl p-6 shadow-sm"
              style={{ backgroundColor: "#f5f9f8" }}
            >
              <h3 className="text-lg font-bold text-gray-800 mb-4">
                Unit Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className={labelClass}>Unit Name *</label>
                  <input
                    type="text"
                    placeholder="e.g., Unit 1: Basics"
                    className={inputClass("unit")}
                    value={formData.unit}
                    onChange={(e) =>
                      setFormData({ ...formData, unit: e.target.value })
                    }
                  />
                  {errors.unit && (
                    <p className="text-red-500 text-xs mt-1">{errors.unit}</p>
                  )}
                </div>
                <div>
                  <label className={labelClass}>Topic *</label>
                  <input
                    type="text"
                    placeholder="e.g., Introduction to Grammar"
                    className={inputClass("topic")}
                    value={formData.topic}
                    onChange={(e) =>
                      setFormData({ ...formData, topic: e.target.value })
                    }
                  />
                  {errors.topic && (
                    <p className="text-red-500 text-xs mt-1">{errors.topic}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Lessons Section */}
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-gray-800">Lessons</h3>
                <button
                  type="button"
                  onClick={addLesson}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg text-white font-semibold transition-all hover:shadow-lg"
                  style={{ backgroundColor: "#95d3a2" }}
                >
                  <FaPlus /> Add Lesson
                </button>
              </div>

              {formData.lessons.map((lesson, lessonIndex) => (
                <div
                  key={lessonIndex}
                  className="bg-white border-2 border-gray-200 rounded-2xl overflow-hidden shadow-lg"
                >
                  {/* Lesson Header */}
                  <div
                    className="p-6 text-white flex items-center justify-between"
                    style={{ backgroundColor: "#359fac" }}
                  >
                    <h4 className="text-lg font-bold">
                      Lesson {lessonIndex + 1}
                    </h4>
                    {formData.lessons.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeLesson(lessonIndex)}
                        className="p-2 hover:opacity-80 transition-opacity"
                      >
                        <FaTrash />
                      </button>
                    )}
                  </div>

                  <div className="p-6 space-y-4">
                    {/* Lesson Details */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <label className={labelClass}>Lesson Number *</label>
                        <input
                          type="text"
                          placeholder="e.g., 1.1"
                          className={inputClass(`lesson_${lessonIndex}_number`)}
                          value={lesson.lessonNumber}
                          onChange={(e) =>
                            updateLesson(
                              lessonIndex,
                              "lessonNumber",
                              e.target.value
                            )
                          }
                        />
                        {errors[`lesson_${lessonIndex}_number`] && (
                          <p className="text-red-500 text-xs mt-1">
                            {errors[`lesson_${lessonIndex}_number`]}
                          </p>
                        )}
                      </div>
                      <div>
                        <label className={labelClass}>Lesson Title *</label>
                        <input
                          type="text"
                          placeholder="e.g., Introduction"
                          className={inputClass(`lesson_${lessonIndex}_title`)}
                          value={lesson.lessonTitle}
                          onChange={(e) =>
                            updateLesson(
                              lessonIndex,
                              "lessonTitle",
                              e.target.value
                            )
                          }
                        />
                        {errors[`lesson_${lessonIndex}_title`] && (
                          <p className="text-red-500 text-xs mt-1">
                            {errors[`lesson_${lessonIndex}_title`]}
                          </p>
                        )}
                      </div>
                      <div>
                        <label className={labelClass}>Points *</label>
                        <input
                          type="number"
                          placeholder="e.g., 100"
                          className={inputClass(`lesson_${lessonIndex}_points`)}
                          value={lesson.points}
                          onChange={(e) =>
                            updateLesson(lessonIndex, "points", e.target.value)
                          }
                        />
                        {errors[`lesson_${lessonIndex}_points`] && (
                          <p className="text-red-500 text-xs mt-1">
                            {errors[`lesson_${lessonIndex}_points`]}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Quizzes Section */}
                    <div className="mt-6 space-y-4">
                      <div className="flex items-center justify-between">
                        <p className="font-semibold text-gray-700">
                          Quizzes ({lesson.quiz.length})
                        </p>
                        <button
                          type="button"
                          onClick={() => addQuiz(lessonIndex)}
                          className="flex items-center gap-2 px-3 py-1 rounded-lg text-sm font-medium transition-colors"
                          style={{
                            color: "#359fac",
                            backgroundColor: "#359fac20",
                          }}
                        >
                          <FaPlus className="text-xs" /> Add Quiz
                        </button>
                      </div>

                      {lesson.quiz.map((quiz, quizIndex) => (
                        <div
                          key={quizIndex}
                          className="bg-gray-50 rounded-2xl p-5 border-2 border-gray-200"
                        >
                          {/* Quiz Header */}
                          <div className="flex items-center justify-between mb-4">
                            <p className="font-semibold text-gray-700">
                              Quiz {quizIndex + 1}
                            </p>
                            {lesson.quiz.length > 1 && (
                              <button
                                type="button"
                                onClick={() =>
                                  removeQuiz(lessonIndex, quizIndex)
                                }
                                className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                              >
                                <FaTrash className="text-sm" />
                              </button>
                            )}
                          </div>

                          {/* Question */}
                          <div className="mb-4">
                            <label className={labelClass}>Question *</label>
                            <textarea
                              placeholder="Enter the quiz question"
                              className={inputClass(
                                `quiz_${lessonIndex}_${quizIndex}_question`
                              )}
                              rows={2}
                              value={quiz.question}
                              onChange={(e) =>
                                updateQuiz(
                                  lessonIndex,
                                  quizIndex,
                                  "question",
                                  e.target.value
                                )
                              }
                            />
                            {errors[
                              `quiz_${lessonIndex}_${quizIndex}_question`
                            ] && (
                              <p className="text-red-500 text-xs mt-1">
                                {
                                  errors[
                                    `quiz_${lessonIndex}_${quizIndex}_question`
                                  ]
                                }
                              </p>
                            )}
                          </div>

                          {/* Options */}
                          <div className="mb-4">
                            <div className="flex items-center justify-between mb-3">
                              <label className={labelClass}>Options *</label>
                              <button
                                type="button"
                                onClick={() =>
                                  addOption(lessonIndex, quizIndex)
                                }
                                className="flex items-center gap-2 px-3 py-1 rounded-lg text-sm font-medium transition-colors"
                                style={{
                                  color: "#359fac",
                                  backgroundColor: "#359fac20",
                                }}
                              >
                                <FaPlus className="text-xs" /> Add Option
                              </button>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                              {quiz.options.map((option, optionIndex) => (
                                <div
                                  key={optionIndex}
                                  className="relative flex items-center gap-2"
                                >
                                  <span
                                    className="flex-shrink-0 w-8 h-8 text-white rounded-full flex items-center justify-center font-semibold text-sm"
                                    style={{ backgroundColor: "#359fac" }}
                                  >
                                    {String.fromCharCode(65 + optionIndex)}
                                  </span>
                                  <input
                                    type="text"
                                    placeholder={`Option ${optionIndex + 1}`}
                                    className={inputClass(
                                      `quiz_${lessonIndex}_${quizIndex}_option_${optionIndex}`
                                    )}
                                    value={option}
                                    onChange={(e) =>
                                      updateOption(
                                        lessonIndex,
                                        quizIndex,
                                        optionIndex,
                                        e.target.value
                                      )
                                    }
                                  />
                                  {quiz.options.length > 2 && (
                                    <button
                                      type="button"
                                      onClick={() =>
                                        removeOption(
                                          lessonIndex,
                                          quizIndex,
                                          optionIndex
                                        )
                                      }
                                      className="flex-shrink-0 p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                                    >
                                      <FaTrash className="text-sm" />
                                    </button>
                                  )}
                                </div>
                              ))}
                            </div>
                            {errors[
                              `quiz_${lessonIndex}_${quizIndex}_options`
                            ] && (
                              <p className="text-red-500 text-xs mt-2">
                                {
                                  errors[
                                    `quiz_${lessonIndex}_${quizIndex}_options`
                                  ]
                                }
                              </p>
                            )}
                          </div>

                          {/* Correct Answer */}
                          <div>
                            <label className={labelClass}>
                              Correct Answer *
                            </label>
                            <input
                              type="text"
                              placeholder="Must match one of the options above"
                              className={inputClass(
                                `quiz_${lessonIndex}_${quizIndex}_answer`
                              )}
                              value={quiz.correctAnswer}
                              onChange={(e) =>
                                updateQuiz(
                                  lessonIndex,
                                  quizIndex,
                                  "correctAnswer",
                                  e.target.value
                                )
                              }
                              style={{
                                backgroundColor: errors[
                                  `quiz_${lessonIndex}_${quizIndex}_answer`
                                ]
                                  ? "#fee2e2"
                                  : "#ecfdf5",
                                borderColor: errors[
                                  `quiz_${lessonIndex}_${quizIndex}_answer`
                                ]
                                  ? "#fca5a5"
                                  : "#a7f3d0",
                              }}
                            />
                            {errors[
                              `quiz_${lessonIndex}_${quizIndex}_answer`
                            ] && (
                              <p className="text-red-500 text-xs mt-1">
                                {
                                  errors[
                                    `quiz_${lessonIndex}_${quizIndex}_answer`
                                  ]
                                }
                              </p>
                            )}
                            {errors[
                              `quiz_${lessonIndex}_${quizIndex}_match`
                            ] && (
                              <p className="text-red-500 text-xs mt-1">
                                {
                                  errors[
                                    `quiz_${lessonIndex}_${quizIndex}_match`
                                  ]
                                }
                              </p>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col md:flex-row gap-4 pt-4">
              <button
                type="button"
                onClick={() => setShowPreview(!showPreview)}
                disabled={isLoading}
                className="flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold text-white transition-all hover:shadow-lg disabled:opacity-50"
                style={{ backgroundColor: "#359fac" }}
              >
                {showPreview ? <FaEyeSlash /> : <FaEye />}
                {showPreview ? "Hide Preview" : "Preview"}
              </button>
              <button
                type="submit"
                disabled={isLoading}
                className="flex-1 px-6 py-3 rounded-xl font-semibold text-white transition-all hover:shadow-lg disabled:opacity-50 flex items-center justify-center gap-2"
                style={{ backgroundColor: "#95d3a2" }}
              >
                {isLoading ? (
                  <>
                    <span className="loading loading-spinner loading-sm"></span>
                    Submitting...
                  </>
                ) : (
                  "Submit Unit"
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Preview Modal */}
        {showPreview && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
              <div
                className="p-6 text-white sticky top-0"
                style={{ backgroundColor: "#359fac" }}
              >
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold">Unit Preview</h2>
                  <button
                    onClick={() => setShowPreview(false)}
                    className="text-2xl hover:opacity-80"
                  >
                    ✕
                  </button>
                </div>
              </div>

              <div className="p-8 space-y-6">
                <div
                  style={{ backgroundColor: "#f5f9f8" }}
                  className="rounded-xl p-4"
                >
                  <p className="text-gray-600">
                    <span className="font-semibold">Unit:</span>{" "}
                    <span className="font-bold" style={{ color: "#359fac" }}>
                      {formData.unit}
                    </span>
                  </p>
                  <p className="text-gray-600 mt-2">
                    <span className="font-semibold">Topic:</span>{" "}
                    <span className="font-bold" style={{ color: "#359fac" }}>
                      {formData.topic}
                    </span>
                  </p>
                </div>

                {formData.lessons.map((lesson, lessonIdx) => (
                  <div
                    key={lessonIdx}
                    className="border-2 border-gray-200 rounded-2xl p-6"
                  >
                    <h3 className="text-xl font-bold text-gray-800 mb-4">
                      Lesson {lesson.lessonNumber}: {lesson.lessonTitle} (
                      {lesson.points} pts)
                    </h3>

                    {lesson.quiz.map((quiz, quizIdx) => (
                      <div
                        key={quizIdx}
                        className="bg-gray-50 rounded-xl p-4 mb-4"
                      >
                        <p className="font-semibold text-gray-700 mb-3">
                          Q{quizIdx + 1}: {quiz.question}
                        </p>
                        <div className="space-y-2 ml-4">
                          {quiz.options.map((option, optIdx) => (
                            <div
                              key={optIdx}
                              className="p-2 rounded-lg"
                              style={{
                                backgroundColor:
                                  option === quiz.correctAnswer
                                    ? "#95d3a240"
                                    : "#f3f4f6",
                                borderLeft: `4px solid ${
                                  option === quiz.correctAnswer
                                    ? "#95d3a2"
                                    : "#d1d5db"
                                }`,
                              }}
                            >
                              <span className="font-medium">
                                {String.fromCharCode(65 + optIdx)}.
                              </span>{" "}
                              {option}
                              {option === quiz.correctAnswer && (
                                <span
                                  className="ml-2 font-bold"
                                  style={{ color: "#359fac" }}
                                >
                                  ✓
                                </span>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default AddUnit;
