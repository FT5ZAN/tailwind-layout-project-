// import bg from "../assets/footer-img.png";
// import arrow from "../assets/arrow.png";
// import google from "../assets/LIND-MEDIA.png";
// import apple from "../assets/LIND-MEDIA.png";

// import { FaLinkedinIn, FaInstagram, FaXTwitter } from "react-icons/fa6";

// function FooterSection() {
//   return (
//     <section
//       className="
//       relative
//       w-full
//       min-h-[90vh]

//       bg-black
//       overflow-hidden
//       "
//     >

//       {/* ================= BACKGROUND ================= */}
//       <img
//         src={bg}
//         alt="Background"
//         className="
//         absolute inset-0
//         w-full h-full
//         object-cover
//         opacity-40
//         "
//       />

//       {/* Dark Overlay */}
//       <div className="absolute inset-0 bg-black/60" />

//       {/* ================= CONTENT ================= */}
//       <div
//         className="
//         relative
//         z-10

//         max-w-7xl mx-auto
//         px-6 py-24

//         grid grid-cols-1
//         lg:grid-cols-3

//         gap-12
//         items-center
//         "
//       >

//         {/* ================= LEFT ================= */}
//         <div className="text-white space-y-6">

//           <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
//             Manage your sales <br />
//             and analytics at one <br />
//             place
//           </h2>

//           {/* Arrow + Text */}
//           <div className="flex items-start gap-4 text-gray-400 max-w-sm">

//             <img
//               src={arrow}
//               alt="Arrow"
//               className="w-6 mt-1"
//             />

//             <p className="text-sm leading-relaxed">
//               Empowering Your Projects, Enhancing Your
//               Success, Every Step of the Way.
//             </p>

//           </div>

//           {/* Social */}
//           <div className="flex gap-4">

//             <IconBtn>
//               <FaLinkedinIn />
//             </IconBtn>

//             <IconBtn>
//               <FaXTwitter />
//             </IconBtn>

//             <IconBtn>
//               <FaInstagram />
//             </IconBtn>

//           </div>

//           <p className="text-xs text-gray-500 mt-4">
//             © roflow.in
//           </p>

//         </div>

//         {/* ================= CENTER ================= */}
//         <div className="text-white space-y-4 text-center lg:text-left">

//           <p className="text-sm text-gray-400">
//             Download our App
//           </p>

//           {/* Google */}
//           <img
//             src={google}
//             alt="Google Play"
//             className="h-12 mx-auto lg:mx-0 cursor-pointer hover:opacity-80 transition"
//           />

//           {/* Apple */}
//           <img
//             src={apple}
//             alt="App Store"
//             className="h-12 mx-auto lg:mx-0 cursor-pointer hover:opacity-80 transition"
//           />

//         </div>

//         {/* ================= RIGHT ================= */}
//         <div className="relative flex justify-center">

//           {/* Glow */}
//           <div
//             className="
//             absolute
//             inset-0
//             bg-green-500/40
//             blur-3xl
//             rounded-full
//             "
//           />

//           {/* <img
//             src={glow}
//             alt="Glowing Card"
//             className="
//             relative
//             w-full
//             max-w-sm

//             drop-shadow-2xl
//             "
//           /> */}

//         </div>

//       </div>

//       {/* ================= BOTTOM ================= */}
//       <div
//         className="
//         relative z-10

//         max-w-7xl mx-auto
//         px-6 pb-6

//         flex justify-end
//         "
//       >
//         <p className="text-xs text-gray-500">
//           Privacy Policy
//         </p>
//       </div>

//     </section>
//   );
// }

// /* ================= ICON BUTTON ================= */

// function IconBtn({ children }) {
//   return (
//     <div
//       className="
//       w-9 h-9

//       rounded-full
//       bg-white/5
//       backdrop-blur-md
//       border border-white/10

//       flex items-center justify-center

//       text-white

//       hover:bg-white/10
//       transition
//       cursor-pointer
//       "
//     >
//       {children}
//     </div>
//   );
// }

// export default FooterSection;
import bg from "../assets/footer-img.png";
import arrow from "../assets/arrow.png";
// import glowCube from "../assets/glow.png"; // the green 3D cube image

import { FaLinkedinIn, FaInstagram, FaXTwitter, FaApple, FaGoogle } from "react-icons/fa6";

function FooterSection() {
  return (
    <section className="relative w-full min-h-[90vh] bg-black overflow-hidden flex flex-col justify-between">

      {/* ===== BG ===== */}
      <img src={bg} alt="" className="absolute inset-0 w-full h-full object-cover opacity-30 pointer-events-none" />
      <div className="absolute inset-0 bg-black/60 pointer-events-none" />

      {/* ===== MAIN ===== */}
      <div className="relative z-10 max-w-6xl mx-auto w-full px-6 pt-14 flex flex-col flex-1">

        {/* ─── HEADING ─── */}
        <h2 className="text-white text-5xl sm:text-6xl lg:text-6xl font-bold leading-tight" style={{ maxWidth: "52%" }}>
          Manage your sales<br />
          and analytics at one<br />
          place
        </h2>

        {/* ─── LOWER ROW: 3 columns, all vertically centered ─── */}
        <div className="flex-1 flex items-center mt-6">
          <div className="w-full grid grid-cols-[1fr_auto_1fr] gap-0 items-center">

            {/* ── LEFT: arrow + text + socials ── */}
            <div className="flex flex-col gap-5 pr-8">
              <img src={arrow} alt="" className="w-7 opacity-60" />
              <p className="text-gray-400 text-xs leading-relaxed" style={{ maxWidth: 170 }}>
                Empowering Your Projects,<br />
                Enhancing Your Success, Every<br />
                Step of the Way.
              </p>
              <div className="flex gap-3">
                <IconBtn><FaLinkedinIn /></IconBtn>
                <IconBtn><FaXTwitter /></IconBtn>
                <IconBtn><FaInstagram /></IconBtn>
              </div>
            </div>

            {/* Vertical dashed divider */}
            <div className="w-px h-40 border-l border-dashed border-white/15 mx-6" />

            {/* ── CENTER: Download buttons ── */}
            <div className="flex flex-col gap-3 justify-center">
              <p className="text-white text-xs font-medium mb-1">Download our App</p>

              <StoreBtn
                icon={<FaGoogle style={{ fontSize: 17 }} />}
                line1="Get It On"
                line2="Google Play"
              />
              <StoreBtn
                icon={<FaApple style={{ fontSize: 19 }} />}
                line1="Download on the"
                line2="App Store"
              />
            </div>

            {/* ── RIGHT: Green cube image ── */}
            {/* <div className="flex justify-end items-center">
              <img
                src={glowCube}
                alt="Glow"
                className="w-56 sm:w-64 object-contain drop-shadow-2xl"
              />
            </div> */}

          </div>
        </div>
      </div>

      {/* ===== BOTTOM BAR ===== */}
      <div className="relative z-10 max-w-6xl mx-auto w-full px-6 pb-5 flex justify-between">
        <p className="text-gray-600 text-xs">© ropflow.in</p>
        <p className="text-gray-500 text-xs cursor-pointer hover:text-gray-300 transition">Privacy Policy</p>
      </div>
    </section>
  );
}

/* ===== APP STORE BUTTON ===== */
function StoreBtn({ icon, line1, line2 }) {
  return (
    <div
      className="flex items-center gap-3 px-4 py-2.5 rounded-lg border border-white/15 bg-white/5 cursor-pointer hover:bg-white/10 transition"
      style={{ minWidth: 190 }}
    >
      <div className="text-white flex-shrink-0">{icon}</div>
      <div className="flex flex-col">
        <span className="text-gray-400" style={{ fontSize: 9 }}>{line1}</span>
        <span className="text-white text-sm font-semibold leading-tight mt-0.5">{line2}</span>
      </div>
    </div>
  );
}

/* ===== SOCIAL ICON ===== */
function IconBtn({ children }) {
  return (
    <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white text-sm cursor-pointer hover:bg-white/10 transition">
      {children}
    </div>
  );
}

export default FooterSection;