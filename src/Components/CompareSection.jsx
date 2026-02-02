// import { FaCheck, FaTimes } from "react-icons/fa";
// import { SiTypeform } from "react-icons/si";

// const features = [
//   "Dynamic copies for questions",
//   "Auto-sequence of questions",
//   "Followup questions on the basis",
//   "AI thank you and start screen",
//   "AI report generation with all important",
// ];

// function CompareSection() {
//   return (
//     <section className="w-full bg-black py-28 overflow-hidden">

//       {/* Title */}
//       <div className="text-center mb-16 px-6">
//         <h2 className="text-white text-3xl sm:text-4xl lg:text-5xl font-bold">
//           Focus on what matters
//         </h2>
//       </div>

//       {/* Table Wrapper */}
//       <div className="max-w-7xl mx-auto px-6 overflow-x-auto">

//         <div
//           className="
//           min-w-[900px]

//           grid grid-cols-[1.4fr_1fr_1fr_1fr]

//           bg-green-950/30
//           rounded-2xl
//           border border-green-500/20
//           backdrop-blur-xl
//           shadow-2xl
//           "
//         >

//           {/* ================= LEFT FEATURES ================= */}
//           <div className="p-8 space-y-6">

//             <div className="h-10" />

//             {features.map((item, i) => (
//               <p
//                 key={i}
//                 className="text-gray-300 text-sm leading-relaxed"
//               >
//                 {item}
//               </p>
//             ))}

//           </div>

//           {/* ================= META COLUMN ================= */}
//           <div
//             className="
//             relative
//             bg-gradient-to-b
//             from-green-700/80
//             to-green-900/90

//             rounded-xl
//             m-4

//             p-6

//             shadow-xl shadow-green-500/30
//             "
//           >

//             {/* Glow Line */}
//             <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-32 h-1 bg-green-400 rounded-full" />

//             <h3 className="text-white font-semibold text-center mb-6">
//               Metaforms
//             </h3>

//             <div className="space-y-6 text-center">

//               {features.map((_, i) => (
//                 <FaCheck
//                   key={i}
//                   className="mx-auto text-green-300"
//                 />
//               ))}

//             </div>

//           </div>

//           {/* ================= TYPEFORM 1 ================= */}
//           <div className="p-8 text-center">

//             <div className="flex items-center justify-center gap-2 mb-6 text-white">
//               <SiTypeform />
//               <span className="font-medium">Typeform</span>
//             </div>

//             <div className="space-y-6">

//               {features.map((_, i) => (
//                 <FaTimes
//                   key={i}
//                   className="mx-auto text-green-700/60"
//                 />
//               ))}

//             </div>

//           </div>

//           {/* ================= TYPEFORM 2 ================= */}
//           <div className="p-8 text-center">

//             <div className="flex items-center justify-center gap-2 mb-6 text-white">
//               <SiTypeform />
//               <span className="font-medium">Typeform</span>
//             </div>

//             <div className="space-y-6">

//               {features.map((_, i) => (
//                 <FaTimes
//                   key={i}
//                   className="mx-auto text-green-700/60"
//                 />
//               ))}

//             </div>

//           </div>

//         </div>

//       </div>

//     </section>
//   );
// }

// export default CompareSection;






import { FaCheck, FaTimes } from "react-icons/fa";
import { SiTypeform } from "react-icons/si";

const features = [
  "Dynamic copies for questions",
  "Auto-sequence of questions",
  "Followup questions on the basis",
  "AI thank you and start screen",
  "AI report generation with all important",
];

// SVG curved green arc that connects down into the Metaforms card
function CurvedArc() {
  return (
    <svg
      viewBox="0 0 160 60"
      className="absolute -top-7 left-1/2 -translate-x-1/2 w-40 h-14 pointer-events-none"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M 20 0 C 20 35, 140 35, 140 60"
        stroke="#22c55e"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.7"
      />
    </svg>
  );
}

function CompareSection() {
  // Header row height + each feature row height (used for alignment)
  const headerH = 56; // px
  const rowH = 52;    // px

  return (
    <section className="w-full bg-black py-28 overflow-hidden">

      {/* Title */}
      <div className="text-center mb-16 px-6">
        <h2 className="text-white text-3xl sm:text-4xl lg:text-5xl font-bold">
          Focus on what matters
        </h2>
      </div>

      {/* Table Wrapper */}
      <div className="max-w-5xl mx-auto px-6 overflow-x-auto">
        <div className="min-w-[780px]">

          {/* Outer dark green container */}
          <div
            className="relative rounded-2xl border border-green-900/50 overflow-visible"
            style={{ background: "linear-gradient(180deg, #0a1f0e 0%, #071510 100%)" }}
          >

            {/* ===== GRID: 5 columns ===== */}
            <div className="grid grid-cols-[2fr_1fr_1fr_1fr_1fr]">

              {/* ─── COL 1: Feature labels ─── */}
              <div className="py-4">
                {/* Empty header space to align with other cols */}
                <div style={{ height: headerH }} />

                {features.map((item, i) => (
                  <div
                    key={i}
                    className="flex items-center px-6"
                    style={{ height: rowH }}
                  >
                    <p className="text-gray-400 text-sm">{item}</p>
                  </div>
                ))}
              </div>

              {/* ─── COL 2: Metaforms (floating raised card) ─── */}
              <div className="relative py-4 flex justify-center">
                {/* The raised card — extends above the outer container */}
                <div
                  className="absolute rounded-xl shadow-xl shadow-green-500/20 z-10 flex flex-col items-center"
                  style={{
                    background: "linear-gradient(180deg, #166534 0%, #14532d 60%, #052e16 100%)",
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                  }}
                >
                  {/* Curved arc SVG on top */}
                  <CurvedArc />

                  {/* "Metaforms" heading */}
                  <div
                    className="flex items-center justify-center"
                    style={{ height: headerH + 28 }} // offset for how far it extends above
                  >
                    <h3 className="text-white font-semibold text-sm">Metaforms</h3>
                  </div>

                  {/* Check rows */}
                  {features.map((_, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-center"
                      style={{ height: rowH }}
                    >
                      {/* Green filled circle with white check */}
                      <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center">
                        <FaCheck className="text-white" style={{ fontSize: 11 }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* ─── COL 3, 4, 5: Typeform columns ─── */}
              {[0, 1, 2].map((col) => (
                <div key={col} className="py-4">
                  {/* Typeform header */}
                  <div
                    className="flex items-center justify-center"
                    style={{ height: headerH }}
                  >
                    <div className="flex items-center gap-1.5 text-white">
                      <SiTypeform style={{ fontSize: 13 }} />
                      <span className="text-xs font-medium">Typeform</span>
                    </div>
                  </div>

                  {/* X rows */}
                  {features.map((_, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-center"
                      style={{ height: rowH }}
                    >
                      <FaTimes className="text-green-800/70" style={{ fontSize: 13 }} />
                    </div>
                  ))}
                </div>
              ))}

            </div>

            {/* ===== Horizontal row dividers ===== */}
            {/* These sit on top of the grid as absolute lines */}
            <div className="absolute inset-0 pointer-events-none">
              {/* Skip the header, draw a line before each feature row */}
              {features.map((_, i) => (
                <div
                  key={i}
                  className="absolute left-0 right-0 border-t border-green-900/40"
                  style={{ top: 16 + headerH + (rowH * i) }}
                />
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

export default CompareSection;