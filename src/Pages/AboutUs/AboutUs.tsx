import { useEffect } from "react";
import SubHeader from "../../Components/SubHeader/SubHeader";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import WhiteButton from "../../Components/Buttons/WhiteBtn";

const AboutUs = () => {
  useEffect(() => {
    window.scroll(0, 0);
  }, []);

  return (
    <div>
      <Helmet>
        <title>About us | English Hive </title>
      </Helmet>

      <div className="container">
        <SubHeader title="About us" />

        {/* Section 1: Our Mission */}
        <section className="my-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h2
                className="text-4xl font-bold mb-6"
                style={{ color: "#359fac" }}
              >
                Our Mission
              </h2>
              <p className="text-lg text-gray-700 mb-4 leading-relaxed">
                At EnglishHive, we believe that learning English should feel
                simple, practical, and achievable for every learner. Our mission
                is to help students build real communication skills through
                step-by-step lessons, meaningful practice, and clear feedback
                instead of random, unstructured content.
              </p>
              <p className="text-lg text-gray-700 mb-4 leading-relaxed">
                The platform brings together interactive lessons, quizzes,
                grammar practice, e-books, and AI-powered translation in one
                place. Whether you are just starting with the basics or
                polishing your existing skills, EnglishHive is designed to guide
                you from your current level toward confident, real-life usage of
                English.
              </p>
              <div className="flex gap-4 mt-8">
                <div
                  className="p-6 rounded-lg text-white"
                  style={{ backgroundColor: "#95d3a2" }}
                >
                  <h3 className="text-2xl font-bold">Growing Community</h3>
                  <p>Motivated learners improving every day</p>
                </div>
                <div
                  className="p-6 rounded-lg text-white"
                  style={{ backgroundColor: "#359fac" }}
                >
                  <h3 className="text-2xl font-bold">Rich Content</h3>
                  <p>Lessons, quizzes, and e-books in one platform</p>
                </div>
              </div>
            </div>
            <div>
              <div
                className="p-8 rounded-lg text-white"
                style={{ backgroundColor: "#95d3a2" }}
              >
                <h3 className="text-3xl font-bold mb-6">Why Choose Us?</h3>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <span className="text-2xl">✓</span>
                    <div>
                      <h4 className="font-bold text-lg">
                        Interactive Learning
                      </h4>
                      <p className="text-sm opacity-90">
                        Learn through structured lessons, quizzes, tasks, and
                        instant feedback instead of one-way content.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-2xl">✓</span>
                    <div>
                      <h4 className="font-bold text-lg">
                        Practice With Context
                      </h4>
                      <p className="text-sm opacity-90">
                        Use AI-powered translation and examples to understand
                        words and sentences in real situations.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-2xl">✓</span>
                    <div>
                      <h4 className="font-bold text-lg">Progress Tracking</h4>
                      <p className="text-sm opacity-90">
                        Follow your lessons, quiz scores, and rewards so you
                        always know how far you have come.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-2xl">✓</span>
                    <div>
                      <h4 className="font-bold text-lg">Learn on Your Time</h4>
                      <p className="text-sm opacity-90">
                        Study at your own pace, from any device, with lessons
                        designed to fit into a busy day.
                      </p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Our Community */}
        <section className="my-16">
          <div className="text-center mb-12">
            <h2
              className="text-4xl font-bold mb-4"
              style={{ color: "#359fac" }}
            >
              Join Our Learning Community
            </h2>
            <p className="text-lg text-gray-700 max-w-2xl mx-auto">
              EnglishHive is not just a set of lessons—it is a space where
              learners can practice, explore, and grow with the help of modern
              tools and supportive features like blogs, leaderboards, and
              rewards.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div
              className="text-center p-8 rounded-lg border-2"
              style={{ borderColor: "#95d3a2" }}
            >
              <div
                className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center text-2xl text-white"
                style={{ backgroundColor: "#359fac" }}
              >
                🎓
              </div>
              <h3
                className="text-2xl font-bold mb-3"
                style={{ color: "#359fac" }}
              >
                Structured Learning Paths
              </h3>
              <p className="text-gray-700">
                Follow clear paths starting from basics to more confident
                speaking, reading, and writing, with lessons arranged in a
                logical order.
              </p>
            </div>

            <div
              className="text-center p-8 rounded-lg border-2"
              style={{ borderColor: "#95d3a2" }}
            >
              <div
                className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center text-2xl text-white"
                style={{ backgroundColor: "#95d3a2" }}
              >
                🌍
              </div>
              <h3
                className="text-2xl font-bold mb-3"
                style={{ color: "#359fac" }}
              >
                Built for Real Learners
              </h3>
              <p className="text-gray-700">
                Designed with students and young professionals in mind, focusing
                on practical skills that support study, work, and daily life.
              </p>
            </div>

            <div
              className="text-center p-8 rounded-lg border-2"
              style={{ borderColor: "#95d3a2" }}
            >
              <div
                className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center text-2xl text-white"
                style={{ backgroundColor: "#359fac" }}
              >
                🚀
              </div>
              <h3
                className="text-2xl font-bold mb-3"
                style={{ color: "#359fac" }}
              >
                Always Improving
              </h3>
              <p className="text-gray-700">
                We continue to refine lessons, add new quizzes, and improve the
                experience based on feedback and new learning practices.
              </p>
            </div>
          </div>

          <div
            className="mt-12 p-8 rounded-lg text-white text-center"
            style={{ backgroundColor: "#359fac" }}
          >
            <h3 className="text-3xl font-bold mb-4">
              Start Your Learning Journey Today
            </h3>
            <p className="mb-6 text-lg">
              Take your first step with EnglishHive and turn small, consistent
              practice into real improvement. Learn at your pace, stay motivated
              with rewards, and use modern tools to make English a natural part
              of your everyday life.
            </p>
            <Link to="/user-dashboard/learning">
              <WhiteButton>Get Started</WhiteButton>
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
};

export default AboutUs;
