import React, { useState } from "react";
import Select from "react-select";
import {
  useForm,
  SubmitHandler,
  Controller,
  useFieldArray,
} from "react-hook-form";
import SectionTitle from "../../Components/SectionTitle/SectionTitle";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import toast from "react-hot-toast";
import {
  FaPlus,
  FaTrash,
  FaSave,
  FaCopy,
  FaGripVertical,
} from "react-icons/fa";
import { MdPreview } from "react-icons/md";

type QuestionType = {
  question: string;
  options: { id?: string; value: string }[];
  correctAnswer: string;
};

type FormValue = {
  Level: string;
  questionData: QuestionType[];
};

const AddCategoryQuiz: React.FC = () => {
  const [axiosSecure] = useAxiosSecure();
  const [isLoading, setIsLoading] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  const {
    register,
    handleSubmit,
    control,
    reset,
    watch,
    formState: { errors },
  } = useForm<FormValue>({
    defaultValues: {
      Level: "easy",
      questionData: [
        {
          question: "",
          options: [{ value: "" }, { value: "" }, { value: "" }, { value: "" }],
          correctAnswer: "",
        },
      ],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "questionData",
  });

  const watchAllFields = watch();

  const onSubmit: SubmitHandler<FormValue> = async (data) => {
    // Convert options to strings for submission
    const formattedData = {
      ...data,
      questionData: data.questionData.map((q) => ({
        ...q,
        options: q.options.map((opt) =>
          typeof opt === "string" ? opt : opt.value
        ),
      })),
    };

    // Validate that all questions have a correct answer
    const hasInvalidAnswers = formattedData.questionData.some((q) => {
      const optionStrings = q.options as string[];
      return !optionStrings.includes(q.correctAnswer);
    });

    if (hasInvalidAnswers) {
      toast.error("Correct answer must be one of the options!");
      return;
    }

    setIsLoading(true);
    try {
      const response = await axiosSecure.post("/quizs/quiz", formattedData);
      if (response.status === 200) {
        toast.success("Quiz saved successfully! 🎉");
        reset();
      } else {
        toast.error("Failed to save quiz. Please try again.");
      }
    } catch (error) {
      console.error("Error saving data:", error);
      toast.error("An error occurred while saving the quiz.");
    } finally {
      setIsLoading(false);
    }
  };

  const addQuestion = () => {
    append({
      question: "",
      options: [{ value: "" }, { value: "" }, { value: "" }, { value: "" }],
      correctAnswer: "",
    });
  };

  const duplicateQuestion = (index: number) => {
    const questionToDuplicate = watchAllFields.questionData[index];
    append(JSON.parse(JSON.stringify(questionToDuplicate)));
    toast.success("Question duplicated!");
  };

  const levelOptions = [
    { value: "easy", label: "🟢 Easy" },
    { value: "normal", label: "🟡 Normal" },
    { value: "hard", label: "🔴 Hard" },
  ];

  return (
    <div
      className="min-h-screen px-4 py-8 md:px-8 lg:px-20 md:py-12"
      style={{ backgroundColor: "#f5f9f8" }}
    >
      <SectionTitle titleLetter="Add " titleWord="Quiz"></SectionTitle>

      {/* Stats Card */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10 mb-8">
        <div
          className="bg-white rounded-2xl shadow-lg p-6 border-l-4"
          style={{ borderColor: "#359fac" }}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">
                Total Questions
              </p>
              <p className="text-3xl font-bold text-gray-800 mt-1">
                {fields.length}
              </p>
            </div>
            <div
              className="p-4 rounded-full"
              style={{ backgroundColor: "#95d3a220" }}
            >
              <span className="text-3xl">📝</span>
            </div>
          </div>
        </div>

        <div
          className="bg-white rounded-2xl shadow-lg p-6 border-l-4"
          style={{ borderColor: "#95d3a2" }}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">
                Difficulty Level
              </p>
              <p className="text-2xl font-bold text-gray-800 mt-1 capitalize">
                {watchAllFields.Level || "Easy"}
              </p>
            </div>
            <div
              className="p-4 rounded-full"
              style={{ backgroundColor: "#359fac20" }}
            >
              <span className="text-3xl">🎯</span>
            </div>
          </div>
        </div>

        <div
          className="bg-white rounded-2xl shadow-lg p-6 border-l-4"
          style={{ borderColor: "#359fac" }}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">Total Options</p>
              <p className="text-3xl font-bold text-gray-800 mt-1">
                {watchAllFields.questionData.reduce(
                  (acc, q) => acc + q.options.length,
                  0
                )}
              </p>
            </div>
            <div
              className="p-4 rounded-full"
              style={{ backgroundColor: "#95d3a220" }}
            >
              <span className="text-3xl">✅</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Form Card */}
      <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
        <div className="p-8 text-white" style={{ backgroundColor: "#359fac" }}>
          <h2 className="text-2xl font-bold">Create New Quiz</h2>
          <p className="mt-2 opacity-90">
            Fill in the details below to create an engaging quiz
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="p-8 space-y-8">
          {/* Level Selection */}
          <div
            className="rounded-2xl p-6 shadow-sm"
            style={{ backgroundColor: "#f5f9f8" }}
          >
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Select Difficulty Level
            </label>
            <Controller
              name="Level"
              control={control}
              rules={{ required: "Please select a difficulty level" }}
              render={({ field }) => (
                <Select
                  {...field}
                  value={levelOptions.find((opt) => opt.value === field.value)}
                  onChange={(option) => field.onChange(option?.value)}
                  options={levelOptions}
                  className="react-select-container"
                  classNamePrefix="react-select"
                  placeholder="Choose difficulty..."
                  styles={{
                    control: (base) => ({
                      ...base,
                      padding: "6px",
                      borderRadius: "12px",
                      border: "2px solid #e5e7eb",
                      boxShadow: "none",
                      "&:hover": {
                        border: `2px solid #359fac`,
                      },
                    }),
                  }}
                />
              )}
            />
            {errors.Level && (
              <p className="text-red-500 text-sm mt-2">
                {errors.Level.message}
              </p>
            )}
          </div>

          {/* Questions */}
          <div className="space-y-6">
            {fields.map((field, questionIndex) => (
              <div
                key={field.id}
                className="bg-gradient-to-br from-white to-gray-50 rounded-2xl shadow-lg border-2 border-gray-200 overflow-hidden transition-all hover:shadow-xl"
              >
                {/* Question Header */}
                <div
                  className="p-4 text-white flex items-center justify-between"
                  style={{ backgroundColor: "#359fac" }}
                >
                  <div className="flex items-center gap-3">
                    <FaGripVertical className="opacity-50" />
                    <h3 className="text-lg font-bold">
                      Question {questionIndex + 1}
                    </h3>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => duplicateQuestion(questionIndex)}
                      className="p-2 rounded-lg transition-colors bg-white/40 hover:bg-white/60"
                      title="Duplicate Question"
                    >
                      <FaCopy />
                    </button>
                    {fields.length > 1 && (
                      <button
                        type="button"
                        onClick={() => {
                          remove(questionIndex);
                          toast.success("Question removed!");
                        }}
                        className="p-2 bg-red-500/80 hover:bg-red-600 rounded-lg transition-colors"
                        title="Delete Question"
                      >
                        <FaTrash />
                      </button>
                    )}
                  </div>
                </div>

                <div className="p-6 space-y-4">
                  {/* Question Input */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Question Text
                    </label>
                    <textarea
                      className="w-full border-2 border-gray-300 rounded-xl p-4 focus:outline-none transition-colors resize-none focus:border-[#359fac]"
                      rows={3}
                      placeholder="Enter your question here..."
                      {...register(`questionData.${questionIndex}.question`, {
                        required: "Question is required",
                      })}
                      onFocus={(e) => (e.target.style.borderColor = "#359fac")}
                      onBlur={(e) => (e.target.style.borderColor = "#d1d5db")}
                    />
                    {errors.questionData?.[questionIndex]?.question && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.questionData[questionIndex]?.question?.message}
                      </p>
                    )}
                  </div>

                  {/* Options */}
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <label className="text-sm font-semibold text-gray-700">
                        Answer Options
                      </label>
                      <button
                        type="button"
                        onClick={() => {
                          const currentOptions =
                            watchAllFields.questionData[questionIndex].options;
                          if (currentOptions.length >= 6) {
                            toast.error("Maximum 6 options allowed!");
                            return;
                          }
                          // Manually update by resetting the field
                          const currentData = watchAllFields.questionData;
                          currentData[questionIndex].options.push({
                            value: "",
                          });
                          reset({
                            ...watchAllFields,
                            questionData: currentData,
                          });
                          toast.success("Option added!");
                        }}
                        className="text-sm font-medium flex items-center gap-1 px-3 py-1 rounded-lg transition-colors"
                        style={{
                          color: "#359fac",
                          backgroundColor: "#359fac20",
                        }}
                      >
                        <FaPlus className="text-xs" />
                        Add Option
                      </button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {watchAllFields.questionData[questionIndex]?.options.map(
                        (_, optionIndex) => (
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
                              className="flex-1 border-2 border-gray-300 rounded-xl p-3 focus:outline-none transition-colors"
                              placeholder={`Option ${optionIndex + 1}`}
                              onFocus={(e) =>
                                (e.target.style.borderColor = "#359fac")
                              }
                              {...register(
                                `questionData.${questionIndex}.options.${optionIndex}.value`,
                                {
                                  required: "Option is required",
                                  onBlur: (e) => {
                                    e.target.style.borderColor = "#d1d5db";
                                  },
                                }
                              )}
                            />

                            {watchAllFields.questionData[questionIndex]?.options
                              .length > 2 && (
                              <button
                                type="button"
                                onClick={() => {
                                  const currentData =
                                    watchAllFields.questionData;
                                  currentData[questionIndex].options.splice(
                                    optionIndex,
                                    1
                                  );
                                  reset({
                                    ...watchAllFields,
                                    questionData: currentData,
                                  });
                                  toast.success("Option removed!");
                                }}
                                className="flex-shrink-0 p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                              >
                                <FaTrash className="text-sm" />
                              </button>
                            )}
                          </div>
                        )
                      )}
                    </div>
                  </div>

                  {/* Correct Answer */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Correct Answer
                    </label>
                    <input
                      className="w-full border-2 rounded-xl p-4 focus:outline-none transition-colors"
                      style={{
                        borderColor: "#95d3a2",
                        backgroundColor: "#95d3a220",
                      }}
                      placeholder="Enter the exact correct answer from options above"
                      {...register(
                        `questionData.${questionIndex}.correctAnswer`,
                        {
                          required: "Correct answer is required",
                        }
                      )}
                      onFocus={(e) => (e.target.style.borderColor = "#95d3a2")}
                      onBlur={(e) => (e.target.style.borderColor = "#95d3a2")}
                    />
                    {errors.questionData?.[questionIndex]?.correctAnswer && (
                      <p className="text-red-500 text-sm mt-1">
                        {
                          errors.questionData[questionIndex]?.correctAnswer
                            ?.message
                        }
                      </p>
                    )}
                    <p className="text-xs text-gray-500 mt-2">
                      💡 Tip: Copy and paste the exact text from one of the
                      options above
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col md:flex-row gap-4">
            <button
              type="button"
              onClick={addQuestion}
              disabled={isLoading}
              className="flex-1 btn text-white px-6 py-4 rounded-xl font-semibold flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transition-all disabled:opacity-50"
              style={{ backgroundColor: "#95d3a2" }}
            >
              <FaPlus />
              Add Another Question
            </button>

            <button
              type="button"
              onClick={() => setShowPreview(!showPreview)}
              disabled={isLoading}
              className="flex-1 btn text-white px-6 py-4 rounded-xl font-semibold flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transition-all disabled:opacity-50"
              style={{ backgroundColor: "#359fac" }}
            >
              <MdPreview />
              {showPreview ? "Hide Preview" : "Preview Quiz"}
            </button>

            <button
              type="submit"
              disabled={isLoading}
              className="flex-1 btn text-white px-6 py-4 rounded-xl font-semibold flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transition-all disabled:opacity-50"
              style={{ backgroundColor: "#95d3a2" }}
            >
              {isLoading ? (
                <>
                  <span className="loading loading-spinner loading-sm"></span>
                  Saving...
                </>
              ) : (
                <>
                  <FaSave />
                  Save Quiz
                </>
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
                <h2 className="text-2xl font-bold">Quiz Preview</h2>
                <button
                  onClick={() => setShowPreview(false)}
                  className="hover:opacity-80 p-2 rounded-lg transition-colors"
                >
                  ✕
                </button>
              </div>
            </div>

            <div className="p-8 space-y-6">
              <div
                className="rounded-xl p-4"
                style={{ backgroundColor: "#f5f9f8" }}
              >
                <p className="text-sm text-gray-600">
                  <span className="font-semibold">Level:</span>{" "}
                  <span
                    className="capitalize font-bold"
                    style={{ color: "#359fac" }}
                  >
                    {watchAllFields.Level}
                  </span>
                </p>
              </div>

              {watchAllFields.questionData.map((question, index) => (
                <div
                  key={index}
                  className="bg-white border-2 border-gray-200 rounded-2xl p-6 shadow-md"
                >
                  <h3 className="font-bold text-lg text-gray-800 mb-4">
                    {index + 1}. {question.question || "No question text"}
                  </h3>
                  <div className="space-y-2">
                    {question.options.map((option, optIndex) => {
                      const optionValue =
                        typeof option === "string" ? option : option.value;
                      return (
                        <div
                          key={optIndex}
                          className={`p-3 rounded-lg border-2 ${
                            optionValue === question.correctAnswer
                              ? "font-semibold"
                              : "bg-gray-50 border-gray-300"
                          }`}
                          style={{
                            backgroundColor:
                              optionValue === question.correctAnswer
                                ? "#95d3a240"
                                : "#f5f9f8",
                            borderColor:
                              optionValue === question.correctAnswer
                                ? "#95d3a2"
                                : "#d1d5db",
                          }}
                        >
                          <span className="font-medium text-gray-700 mr-2">
                            {String.fromCharCode(65 + optIndex)}.
                          </span>
                          {optionValue || `Option ${optIndex + 1}`}
                          {optionValue === question.correctAnswer && (
                            <span className="ml-2" style={{ color: "#359fac" }}>
                              ✓ Correct
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AddCategoryQuiz;
