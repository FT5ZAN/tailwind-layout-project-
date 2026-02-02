// import blog1 from "../assets/image-section-one.png";
// import blog2 from "../assets/image-section-two.png";
// import blog3 from "../assets/image-section-three.png";

// function BlogSection() {
//   return (
//     <section className="w-full bg-black py-28">

//       {/* ================= HEADER ================= */}
//       <div className="max-w-7xl mx-auto px-6 mb-14">

//         <h2 className="text-white text-3xl sm:text-4xl font-bold mb-2">
//           Blogs and newsroom updates
//         </h2>

//         <p className="text-gray-400 max-w-xl text-sm">
//           A community for India’s investors hang out and talk about
//           investments, personal finance
//         </p>

//       </div>

//       {/* ================= GRID ================= */}
//       <div
//         className="
//         max-w-7xl mx-auto px-6

//         grid grid-cols-1
//         lg:grid-cols-3

//         gap-6
//         "
//       >

//         {/* ========== BIG LEFT CARD ========== */}
//         <div className="lg:row-span-2">

//           <BlogCard
//             img={blog1}
//             title="Timely alerts & sync ups"
//             desc="Pick winning stocks confidently with 130+ filters or create your own goal-based screens"
//             tall
//           />

//         </div>

//         {/* ========== RIGHT TOP ========== */}
//         <BlogCard
//           img={blog2}
//           title="Timely alerts"
//           desc="Pick winning stocks confidently with 130+ filters or create your own goal-based screens"
//         />

//         {/* ========== BOTTOM WIDE ========== */}
//         <div className="lg:col-span-2">

//           <BlogCard
//             img={blog3}
//             title="Timely alerts & sync ups"
//             desc="Pick winning stocks confidently with 130+ filters or create your own goal-based screens"
//             wide
//           />

//         </div>

//       </div>

//     </section>
//   );
// }

// /* ================= CARD COMPONENT ================= */

// function BlogCard({ img, title, desc, tall, wide }) {
//   return (
//     <div
//       className={`
//       relative
//       w-full

//       ${tall ? "h-[420px] lg:h-full" : "h-[260px]"}
//       ${wide ? "h-[260px] lg:h-[240px]" : ""}

//       rounded-2xl
//       overflow-hidden

//       group
//       cursor-pointer
//       `}
//     >

//       {/* Background Image */}
//       <img
//         src={img}
//         alt={title}
//         className="
//         absolute inset-0
//         w-full h-full
//         object-cover

//         group-hover:scale-105
//         transition duration-500
//         "
//       />

//       {/* Dark Overlay */}
//       <div className="absolute inset-0 bg-black/50 group-hover:bg-black/60 transition" />

//       {/* Glass Bottom */}
//       <div
//         className="
//         absolute bottom-0 left-0 w-full

//         p-5

//         bg-white/5
//         backdrop-blur-md
//         border-t border-white/10
//         "
//       >

//         <h3 className="text-white font-semibold mb-1">
//           {title}
//         </h3>

//         <p className="text-gray-300 text-xs leading-relaxed line-clamp-2">
//           {desc}
//         </p>

//       </div>

//     </div>
//   );
// }

// export default BlogSection;



import blog1 from "../assets/image-section-one.png";
import blog2 from "../assets/image-section-two.png";
import blog3 from "../assets/image-section-three.png";

function BlogSection() {
  return (
    <section className="w-full bg-black py-28 relative">

      {/* Dark green dot pattern background texture */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle, rgba(34,197,94,0.25) 1px, transparent 1px)`,
          backgroundSize: "24px 24px",
          backgroundPosition: "12px 12px",
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-6">

        {/* ===== HEADER ===== */}
        <div className="mb-8">
          <h2 className="text-white text-3xl sm:text-4xl font-bold mb-2">
            Blogs and newsroom updates
          </h2>
          <p className="text-gray-500 text-xs max-w-lg">
            A community for India's investors hang out and talk about
            investments, personal finance
          </p>
        </div>

        {/* ===== ROW 1: Two cards, 3:2 ratio ===== */}
        <div className="grid grid-cols-[3fr_2fr] gap-4 mb-4">

          {/* Left — wider */}
          <BlogCard
            img={blog1}
            title="Timely alerts & sync ups"
            desc="Pick winning stocks confidently with 130+ filters or create your own goal-based screensPick winning stocks confidently with 130+ filters or create your own goal-based screens"
            height="h-[380px]"
          />

          {/* Right — narrower */}
          <BlogCard
            img={blog2}
            title="Timely alerts"
            desc="Pick winning stocks confidently with 130+ filters or create your own goal-based screens"
            height="h-[380px]"
          />

        </div>

        {/* ===== ROW 2: One full-width shorter card ===== */}
        <BlogCard
          img={blog3}
          title="Timely alerts & sync ups"
          desc="Pick winning stocks confidently with 130+ filters or create your own goal-based screensPick winning stocks confidently"
          height="h-[220px]"
        />

      </div>
    </section>
  );
}

/* ===== CARD ===== */
function BlogCard({ img, title, desc, height }) {
  return (
    <div
      className={`relative w-full ${height} rounded-xl overflow-hidden group cursor-pointer`}
    >
      {/* Background image */}
      <img
        src={img}
        alt={title}
        className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
      />

      {/* Bottom gradient overlay — no glass, no blur, just a fade to black */}
      <div
        className="absolute inset-0"
        style={{
          background: "linear-gradient(to top, rgba(0,0,0,0.82) 0%, rgba(0,0,0,0.4) 40%, transparent 65%)",
        }}
      />

      {/* Text — bottom left, over the gradient */}
      <div className="absolute bottom-0 left-0 w-full p-5">
        <h3 className="text-white font-semibold text-base mb-1.5">
          {title}
        </h3>
        <p className="text-gray-400 text-xs leading-relaxed line-clamp-3">
          {desc}
        </p>
      </div>
    </div>
  );
}

export default BlogSection;