/**
 * Building-block shapes that drift behind dark sections: the circles,
 * triangles, squares and stars of a pre-primary classroom. Decorative only.
 */
export function Shapes() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 hidden overflow-hidden md:block"
    >
      <span data-parallax="0.12" className="absolute left-[6%] top-[14%] block">
        <span className="float block size-10 rounded-full border-[6px] border-tassel/70" />
      </span>
      <span data-parallax="-0.1" className="absolute left-[46%] top-[9%] block">
        <svg
          className="float-slow size-11 text-sky/70"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinejoin="round"
        >
          <path d="M12 3 22 20H2z" />
        </svg>
      </span>
      <span
        data-parallax="0.18"
        className="absolute right-[5%] top-[58%] block"
      >
        <span className="spin-slow block size-9 rounded-lg border-[5px] border-sash/70" />
      </span>
      <span
        data-parallax="-0.14"
        className="absolute bottom-[20%] left-[40%] block"
      >
        <svg
          className="float size-9 text-tassel/60"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M12 2.5l2.9 6.1 6.6.9-4.8 4.6 1.2 6.6L12 17.5l-5.9 3.2 1.2-6.6L2.5 9.5l6.6-.9z" />
        </svg>
      </span>
      <span
        data-parallax="0.08"
        className="absolute bottom-[30%] left-[3%] block"
      >
        <svg
          className="float-slow h-6 w-20 text-white/35"
          viewBox="0 0 80 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinecap="round"
        >
          <path d="M2 12c6-10 13-10 19 0s13 10 19 0 13-10 19 0 13 10 19 0" />
        </svg>
      </span>
      <span
        data-parallax="-0.2"
        className="absolute right-[38%] top-[72%] block"
      >
        <span className="float block size-5 rounded-full bg-sky/60" />
      </span>
    </div>
  );
}
