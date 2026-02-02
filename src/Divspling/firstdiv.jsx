import bg from "../assets/banner-avater.png";
import dash from "../assets/main-dashboard.png";
import SplitText from "../Components/SplitText.jsx";
import LogoSection from "../components/LogoSection.jsx";
import dashboard from "../assets/manage-dashboard.png";
import FeatureCards from "../components/FeatureCards.jsx";
import AdvancedFeatures from "../Components/AdvancedFeatures.jsx";
import TrackSection from "../components/TrackSection.jsx";
import VideoSection from "../components/VideoSection.jsx";
import Testimonials from "../components/Testimonials.jsx";
import CompareSection from "../components/CompareSection.jsx";
import StatsSection from "../components/StatsSection";
import BlogSection from "../components/BlogSection";
import FAQSection from "../components/FAQSection";
import FooterSection from "../components/FooterSection";

function FirstDiv() {
  return (
    <>
      <div className=" relative w-full min-h-screen bg-black  flex justify-center items-center flex-col  ">
        <img src={bg} className=" w-full h-full relative  " />

        {/* first half st*/}
        <div className="w-full min-h-screen absolute top-0 left-0 flex flex-col justify-center items-center pt-20  ">
          {/* btn st*/}
          <div
            className="inline-flex items-center gap-2 mb-2 px-5 py-2.5 text-sm text-white
 bg-white/10 border border-white/15 rounded-sm
 backdrop-blur-md shadow-lg shadow-black/20
 hover:bg-white/20 transition cursor-pointer"
          >
            <span>Raised $1.5M Funding</span>

            <span className="text-gray-300">·</span>

            <span className="text-gray-300">Read More →</span>
          </div>
          {/* btn end */}
          {/* slpeting text animation st */}

          <div className=" max-w-3xl min-h-[30vh] p-5 flex justify-center items-center  ">
            <SplitText
              text="Manage your sales and analytics at one place"
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight"
              delay={60}
              duration={1.4}
              from={{ opacity: 0, y: 50 }}
              to={{ opacity: 1, y: 0 }}
            />
          </div>
          {/* slpeting text animation ed*/}
          {/* p div st */}
          <div className=" min-h-[10vh] flex justify-center items-center max-w-xl px-4 mt-4 text-center ">
            <p className=" text-gray-300 max-w-2xl mx-auto text-sm sm:text-base">
              Track performance, manage subscriptions, and grow your business
              with our modern analytics platform.
            </p>
          </div>
          {/* p div ed */}
          {/* button div st */}
          <div className="min-h-[10vh] flex flex-col sm:flex-row gap-4 justify-center max-w-xl px-4 mt-10  ">
            <button className="px-6 py-3 bg-white text-black rounded-lg font-medium hover:bg-gray-200 transition">
              Buy Template
            </button>

            <button
              className="px-6 py-3
  text-white
  rounded-lg
  font-medium

  bg-white/5
  backdrop-blur-md

  border border-green-400/60

  shadow-md shadow-green-500/20

  hover:bg-white/10
  hover:border-green-400
  hover:shadow-green-400/40

  transition-all duration-300
  "
            >
              Book Demo
            </button>
          </div>

          {/* button div ed */}
        </div>
        {/* first half ed */}
        {/* second half st */}
        <div className="  w-full min-h-screen absolute top-170 left-0 flex flex-col justify-center items-center p-5 ">
          <div className=" flex justify-center items-center">
            <img
              src={dash}
              alt="Dashboard"
              className="w-full max-w-4xl rounded-xl shadow-2xl"
            />
          </div>
          {/* corasul div st */}

          <div className="w-full min-h-[10vh] mt-20 shadow-[0_-100px_25px_rgba(0,0,0,0.6)] ">
            <LogoSection />
          </div>
          {/* corasul div ed */}

          <section className="w-full bg-black py-24 overflow-hidden">
            <div
              className="
        max-w-7xl mx-auto px-6

        grid grid-cols-1 lg:grid-cols-2
        gap-12 lg:gap-20

        items-center
        "
            >
              {/* ================= LEFT CONTENT ================= */}
              <div className="text-white space-y-6">
                {/* Title */}
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
                  Keep track of <br /> all usage
                </h2>

                {/* Description */}
                <p className="text-gray-400 max-w-md leading-relaxed">
                  Tracking all usages for efficient management and comprehensive
                  oversight.
                </p>

                {/* Feature List */}
                <ul className="space-y-3 text-sm sm:text-base">
                  <li className="flex items-center gap-3">
                    <span className="text-green-400">✔</span>
                    Comprehensive Usage Monitoring
                  </li>

                  <li className="flex items-center gap-3">
                    <span className="text-green-400">✔</span>
                    Efficient Management
                  </li>

                  <li className="flex items-center gap-3">
                    <span className="text-green-400">✔</span>
                    Enhanced Oversight
                  </li>
                </ul>

                {/* Button */}
                <button
                  className="
            mt-6
            px-6 py-3
            rounded-lg
            text-white
            font-medium

            bg-white/5
            backdrop-blur-md
            border border-white/15

            hover:bg-white/10
            transition-all duration-300

            flex items-center gap-2
            "
                >
                  Go to Watchlist →
                </button>
              </div>

              {/* ================= RIGHT IMAGE ================= */}
              <div className="relative flex justify-center">
                {/* Glow Effect */}
                <div
                  className="
            absolute
            inset-0
            bg-green-500/20
            blur-3xl
            rounded-full
            "
                />

                {/* Image */}
                <img
                  src={dashboard}
                  alt="Usage Dashboard"
                  className="
            relative
            w-full
            max-w-md sm:max-w-lg lg:max-w-xl

            rounded-2xl
            shadow-2xl
            border border-white/10
            "
                />
              </div>
            </div>
          </section>
          <FeatureCards />
          <AdvancedFeatures />
          <TrackSection />
          <VideoSection/>
          <Testimonials/>
          <CompareSection/>
          <StatsSection/>
          <BlogSection/>
          <FAQSection/>
          <FooterSection/>
        </div>
        {/* second half ed */}
      </div>
    </>
  );
}
export default FirstDiv;
