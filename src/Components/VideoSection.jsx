// import { useState } from "react";

// import video from "../assets/vdo.mp4";   // your video
// import thumb from "../assets/lapbanner.png"; // your thumbnail

// function VideoSection() {
//   const [play, setPlay] = useState(false);
//   const [mode, setMode] = useState("creator"); // dummy toggle

//   return (
//     <section className="w-full bg-black py-28 overflow-hidden">

//       {/* ================= HEADER ================= */}
//       <div className="max-w-4xl mx-auto px-6 text-center mb-12">

//         <h2 className="text-white text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
//           Focus on what matters
//         </h2>

//         <p className="text-gray-400 max-w-xl mx-auto mb-6">
//           Checkout how both end of forms look like for our users
//         </p>

//         {/* Toggle */}
        // <div className="inline-flex bg-white/5 backdrop-blur-md rounded-full p-1 border border-white/10">

        //   <button
        //     onClick={() => setMode("creator")}
        //     className={`
        //     px-4 py-2 rounded-full text-sm font-medium transition
        //     ${
        //       mode === "creator"
        //         ? "bg-white/10 text-white"
        //         : "text-gray-400"
        //     }
        //     `}
        //   >
        //     🟠 Creator View
        //   </button>

        //   <button
        //     onClick={() => setMode("user")}
        //     className={`
        //     px-4 py-2 rounded-full text-sm font-medium transition
        //     ${
        //       mode === "user"
        //         ? "bg-white/10 text-white"
        //         : "text-gray-400"
        //     }
        //     `}
        //   >
        //     🟣 End User View
        //   </button>

        // </div>

//       </div>

//       {/* ================= VIDEO ================= */}
//       <div className="relative max-w-6xl mx-auto px-6">

//         {/* Glass Frame */}
//         <div
//           className="
//           relative
//           rounded-2xl
//           overflow-hidden

//           border border-white/15
//           bg-white/5
//           backdrop-blur-xl

//           shadow-2xl
//           "
//         >

//           {!play && (
//             <div
//               className="absolute inset-0 cursor-pointer group"
//               onClick={() => setPlay(true)}
//             >

//               {/* Thumbnail */}
//               <img
//                 src={thumb}
//                 alt="Preview"
//                 className="w-full h-full object-cover"
//               />

//               {/* Dark Overlay */}
//               <div className="absolute inset-0 bg-black/40" />

//               {/* Play Button */}
//               <div
//                 className="
//                 absolute inset-0
//                 flex items-center justify-center
//                 "
//               >
//                 <div
//                   className="
//                   w-16 h-16
//                   sm:w-20 sm:h-20

//                   rounded-full
//                   bg-white/20
//                   backdrop-blur-md

//                   flex items-center justify-center

//                   group-hover:scale-110
//                   transition
//                   "
//                 >
//                   ▶
//                 </div>
//               </div>

//             </div>
//           )}

//           {play && (
//             <video
//               src={video}
//               controls
//               autoPlay
//               className="w-full h-full"
//             />
//           )}

//         </div>

//         {/* ================= FLOOR GRID ================= */}
//         <div
//           className="
//           absolute
//           left-1/2
//           -translate-x-1/2
//           bottom-[-120px]

//           w-[120%]
//           h-48

//           bg-[linear-gradient(transparent_90%,rgba(34,197,94,0.3)_100%)]
//           [background-size:40px_40px]

//           [transform:perspective(500px)_rotateX(65deg)]

//           opacity-30
//           pointer-events-none
//           "
//         />

//       </div>

//     </section>
//   );
// }

// export default VideoSection;









import thumb from "../assets/lapbanner.png"; // your thumbnail
import { useState } from "react";
function VideoSection() {
     const [mode, setMode] = useState("creator");
  return (
    <section className="w-full bg-black py-28 overflow-hidden">

      {/* ================= HEADER ================= */}
      <div className="max-w-4xl mx-auto px-6 text-center mb-12">

        <h2 className="text-white text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
          Focus on what matters
        </h2>

        <p className="text-gray-400 max-w-xl mx-auto mb-6">
          Checkout how both end of forms look like for our users
        </p>

        {/* Toggle (Dummy) */}
        {/* <div className="inline-flex bg-white/5 backdrop-blur-md rounded-full p-1 border border-white/10">

          <button className="px-4 py-2 rounded-full text-sm font-medium bg-white/10 text-white">
            🟠 Creator View
          </button>

          <button className="px-4 py-2 rounded-full text-sm font-medium text-gray-400">
            🟣 End User View
          </button>

        </div> */}
         <div className="inline-flex bg-white/5 backdrop-blur-md rounded-full p-1 border border-white/10">

          <button
            onClick={() => setMode("creator")}
            className={`
            px-4 py-2 rounded-full text-sm font-medium transition
            ${
              mode === "creator"
                ? "bg-white/10 text-white"
                : "text-gray-400"
            }
            `}
          >
            🟠 Creator View
          </button>

          <button
            onClick={() => setMode("user")}
            className={`
            px-4 py-2 rounded-full text-sm font-medium transition
            ${
              mode === "user"
                ? "bg-white/10 text-white"
                : "text-gray-400"
            }
            `}
          >
            🟣 End User View
          </button>

        </div>

      </div>

      {/* ================= IMAGE ================= */}
      <div className="relative max-w-6xl mx-auto px-6">

        {/* Glass Frame */}
        <div
          className="
          relative
          rounded-2xl
          overflow-hidden

          border border-white/15
          bg-white/5
          backdrop-blur-xl

          shadow-2xl
          "
        >

          {/* Thumbnail */}
          <img
            src={thumb}
            alt="Preview"
            className="w-full h-full object-cover"
          />

          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-black/40" />

          {/* Play Button (UI Only)
          <div className="absolute inset-0 flex items-center justify-center">

            <div
              className="
              w-16 h-16 sm:w-20 sm:h-20

              rounded-full
              bg-white/20
              backdrop-blur-md

              flex items-center justify-center

              hover:scale-110
              transition cursor-pointer
              "
            >
              ▶
            </div>

          </div> */}

        </div>

        {/* ================= FLOOR GRID ================= */}
        <div
          className="
          absolute
          left-1/2
          -translate-x-1/2
          bottom-[-120px]

          w-[120%]
          h-48

          bg-[linear-gradient(transparent_90%,rgba(34,197,94,0.3)_100%)]
          [background-size:40px_40px]

          [transform:perspective(500px)_rotateX(65deg)]

          opacity-30
          pointer-events-none
          "
        />

      </div>

    </section>
  );
}

export default VideoSection;
