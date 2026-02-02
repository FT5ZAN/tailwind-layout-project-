// import transImg from "../assets/history-card.png";
// import friendsImg from "../assets/combine-card.png";
// import remindImg from "../assets/date-card.png";

// const cards = [
//   {
//     title: "Transactions",
//     desc: "Pick winning stocks confidently with 130+ filters or create your own",
//     img: transImg,
//     gradient: "from-green-700/90 to-green-900/90",
//   },
//   {
//     title: "Friends and family",
//     desc: "Pick winning stocks confidently with 130+ filters or create your own",
//     img: friendsImg,
//     gradient: "from-indigo-600/90 to-purple-800/90",
//   },
//   {
//     title: "Timely reminders",
//     desc: "Pick winning stocks confidently with 130+ filters or create your own",
//     img: remindImg,
//     gradient: "from-yellow-700/90 to-amber-900/90",
//   },
// ];

// function TrackSection() {
//   return (
//     <section className="w-full bg-black py-28">

//       {/* Title */}
//       <div className="max-w-7xl mx-auto px-6 mb-16">

//         <h2 className="text-white text-3xl sm:text-4xl lg:text-5xl font-bold max-w-xl leading-tight">
//           Track what <br /> matters to you
//         </h2>

//       </div>

//       {/* Cards */}
//       <div
//         className="
//         max-w-7xl mx-auto px-6

//         grid grid-cols-1
//         md:grid-cols-2
//         lg:grid-cols-3

//         gap-8
//         "
//       >

//         {cards.map((card, i) => (
//           <div
//             key={i}
//             className="
//             relative
//             h-[420px] sm:h-[460px]

//             rounded-2xl
//             overflow-hidden

//             bg-gradient-to-br
//             "
//             style={{
//               background: `linear-gradient(135deg, ${
//                 card.gradient.includes("green")
//                   ? "#166534, #064e3b"
//                   : card.gradient.includes("indigo")
//                   ? "#4f46e5, #581c87"
//                   : "#a16207, #78350f"
//               })`,
//             }}
//           >

//             {/* Overlay Texture */}
//             <div className="absolute inset-0 bg-black/10" />

//             {/* Content */}
//             <div className="relative z-10 p-6 text-white h-full flex flex-col">

//               {/* Header */}
//               <div>
//                 <h3 className="text-xl font-semibold mb-2">
//                   {card.title}
//                 </h3>

//                 <p className="text-sm text-white/80 leading-relaxed">
//                   {card.desc}
//                 </p>
//               </div>

//               {/* Image */}
//               <div className="mt-auto flex justify-center pt-6">

//                 <img
//                   src={card.img}
//                   alt={card.title}
//                   className="
//                   w-full max-w-[240px]

//                   object-contain
//                   drop-shadow-xl
//                   "
//                 />

//               </div>

//             </div>
//           </div>
//         ))}

//       </div>
//     </section>
//   );
// }

// export default TrackSection;







import transImg from "../assets/history-card.png";
import friendsImg from "../assets/combine-card.png";
import remindImg from "../assets/date-card.png";

const cards = [
  {
    title: "Transactions",
    desc: "Pick winning stocks confidently with 130+ filters or create your",
    img: transImg,
    bg: "linear-gradient(180deg, #1a5c35 0%, #0d3b24 100%)",
    height: "h-[440px] sm:h-[480px]",
  },
  {
    title: "Friends and family",
    desc: "Pick winning stocks confidently with 130+ filters or create your own",
    img: friendsImg,
    bg: "linear-gradient(180deg, #4338ca 0%, #5b21b6 50%, #6d28d9 100%)",
    height: "h-[480px] sm:h-[530px]", // taller
  },
  {
    title: "Timely reminders",
    desc: "Pick winning stocks confidently with 130+ filters or creat",
    img: remindImg,
    bg: "linear-gradient(180deg, #78716c 0%, #6b5a2f 40%, #44350f 100%)",
    height: "h-[440px] sm:h-[480px]",
  },
];

function TrackSection() {
  return (
    <section className="w-full bg-black py-28">

      {/* Section heading — very large, left-aligned */}
      <div className="max-w-6xl mx-auto px-6 mb-14">
        <h2 className="text-white text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight">
          Track what<br />matters to you
        </h2>
      </div>

      {/* Cards row */}
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row gap-5 items-end">

        {cards.map((card, i) => (
          <div
            key={i}
            className={`
              relative w-full sm:flex-1
              ${card.height}
              rounded-2xl overflow-hidden
            `}
            style={{ background: card.bg }}
          >
            {/* Text block — top, with padding */}
            <div className="relative z-10 p-5 pt-6">
              <h3 className="text-white text-xl font-semibold mb-2">
                {card.title}
              </h3>
              <p className="text-white/70 text-xs leading-relaxed">
                {card.desc}
              </p>
            </div>

            {/* Image — fills remaining space, bleeds to edges */}
            <div className="absolute bottom-0 left-0 right-0 flex items-end justify-center">
              <img
                src={card.img}
                alt={card.title}
                className="w-full object-contain object-bottom"
                style={{ maxHeight: "75%" }}
              />
            </div>
          </div>
        ))}

      </div>
    </section>
  );
}

export default TrackSection;