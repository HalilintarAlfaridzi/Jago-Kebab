import { grabOrderLink } from "../../utils/orderLinks.js";

function GrabLogo({ compact = false }) {
  const className = compact
    ? "text-lg font-black tracking-normal"
    : "text-xl font-black tracking-normal";

  return (
    <span aria-hidden="true" className={className}>
      Grab
    </span>
  );
}

function FloatingGrabOrder() {
  return (
    <>
      <a
        aria-label="Order lewat Grab"
        className="focus-ring fixed bottom-5 right-5 z-50 hidden h-14 min-w-14 items-center justify-center rounded-full bg-[#00b14f] px-3 text-white shadow-lg shadow-green-950/25 transition hover:bg-[#009f47] sm:flex"
        href={grabOrderLink}
        rel="noreferrer"
        target="_blank"
      >
        <GrabLogo />
      </a>
      <div className="fixed inset-x-3 bottom-3 z-50 sm:hidden">
        <a
          className="focus-ring flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#00b14f] px-5 font-bold text-white shadow-lg shadow-green-950/25"
          href={grabOrderLink}
          rel="noreferrer"
          target="_blank"
        >
          <GrabLogo compact />
          Order via Grab
        </a>
      </div>
    </>
  );
}

export default FloatingGrabOrder;
