// import { Link } from "react-router-dom";
// import { FiArrowLeft } from "react-icons/fi";

// export default function NotFound() {
//   return (
//     <section className="min-h-screen flex items-center justify-center bg-brand-dark px-6 text-center">
//       <div>
//         <p className="text-7xl font-bold text-gradient mb-4">404</p>
//         <h1 className="text-2xl font-bold text-white mb-3">Page not found</h1>
//         <p className="text-brand-gray/70 mb-8">The page you're looking for doesn't exist or has moved.</p>
//         <Link to="/" className="btn-primary">
//           <FiArrowLeft /> Back to Home
//         </Link>
//       </div>
//     </section>
//   );
// }



import { Link } from "react-router-dom";
import { FiArrowLeft } from "react-icons/fi";

export default function NotFound() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-brand-dark px-6 text-center relative overflow-hidden">
      {/* subtle ambient glow, kept quiet so the border/type carry the design */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[420px] h-[420px] rounded-full bg-brand-green/10 blur-[120px] pointer-events-none" />

      <div className="relative rounded-2xl border border-white/10 bg-white/[0.02] px-10 py-14 md:px-16 md:py-16 max-w-md w-full">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-bold tracking-widest uppercase text-brand-green mb-6">
          Error 404
        </span>

        <p className="text-6xl md:text-7xl font-extrabold text-white leading-none mb-4">404</p>

        <h1 className="text-xl md:text-2xl font-bold text-white mb-2">Page not found</h1>
        <p className="text-brand-gray/70 text-sm md:text-base mb-8 leading-relaxed">
          The page you&rsquo;re looking for doesn&rsquo;t exist or has moved.
        </p>

        <Link to="/" className="btn-primary inline-flex justify-center">
          <FiArrowLeft /> Back to Home
        </Link>
      </div>
    </section>
  );
}