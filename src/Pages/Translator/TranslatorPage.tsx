import React, { useState } from "react";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import SubHeader from "../../Components/SubHeader/SubHeader";
import WhiteButton from "../../Components/Buttons/WhiteBtn";
import { Helmet } from "react-helmet-async";

interface Translation {
  word: string;
  explanation: string;
}

interface TranslationOutput {
  original: string;
  translations: Translation[];
  bestFit: string;
}

const TranslatorPage: React.FC = () => {
  const [input, setInput] = useState<string>("");
  const [output, setOutput] = useState<TranslationOutput | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");
  const [axiosSecure] = useAxiosSecure();

  const handleTranslate = async () => {
    if (!input.trim() || isLoading) return;

    setIsLoading(true);
    setError("");

    try {
      const response = await axiosSecure.post("/translation", {
        text: input,
        targetLanguage: "Bengali",
      });

      setOutput(response.data);
    } catch (err: any) {
      console.error("Translation Error:", err);
      setError("Failed to translate text. Try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleTranslate();
    }
  };

  const OutputContent = () => (
    <>
      {output ? (
        <>
          <p>
            👉 <strong>Best fit:</strong> {output.bestFit}
          </p>
          <div className="mt-2">
            <strong>Bengali Translations (with nuance):</strong>
            <ul className="list-disc pl-5">
              {output.translations.map((t: Translation, idx: number) => (
                <li key={idx}>
                  <strong>{t.word}</strong> – {t.explanation}
                </li>
              ))}
            </ul>
          </div>
        </>
      ) : (
        <p className="text-gray-400">Translation appears here...</p>
      )}
    </>
  );

  return (
    <>
      <Helmet>
        <title>Translator | English Hive</title>
      </Helmet>
      <div className="container">
        <SubHeader title="Translator" />

        <p className="text-right text-[10px] mb-2">powered by gemini</p>

        {error && (
          <p className="text-red-500 text-center mt-4 mb-4 text-[12px]">
            {error}
          </p>
        )}

        <div className="w-full">
          <div
            className="grid md:grid-cols-2 w-full h-full gap-10"
            style={{ minHeight: "250px" }}
          >
            <div className="w-full">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Type text to translate"
                className="w-full h-full border p-3 rounded-lg focus:outline-none focus:ring-1 focus:ring-black resize-none"
                rows={10}
              />
            </div>
            <div className="w-full hidden md:block">
              <div
                className="p-4 border rounded-lg shadow-sm bg-gray-50 text-left overflow-y-auto h-full"
                style={{ minHeight: "270px", maxHeight: "270px" }}
              >
                <OutputContent />
              </div>
            </div>
          </div>

          <div className="text-center mt-8 mb-8 md:mb-0">
            <WhiteButton
              onClick={handleTranslate}
              disabled={!input.trim() || isLoading}
              className="bg-gradient-to-r from-[#95d3a2] to-[#359fac] text-white hover:shadow-lg hover:scale-105 active:scale-95 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isLoading ? "Translating..." : "Translate"}
            </WhiteButton>
          </div>

          <div
            className="block md:hidden p-4 border rounded-lg shadow-sm bg-gray-50 text-left overflow-y-auto mb-8"
            style={{ minHeight: "270px", maxHeight: "270px" }}
          >
            <OutputContent />
          </div>
        </div>
      </div>
    </>
  );
};

export default TranslatorPage;
