import Link from "next/link";

export default function BookDemoCTA() {
  return (
    <section id="book-demo" className="bg-white py-12 md:py-16">
      <div className="mx-auto max-w-6xl px-5 text-center md:px-8">
        <h2 className="display-md mb-4 font-bold text-[#222222]">
          See how 8AM can support your school.
        </h2>
        <p className="mx-auto mb-6 max-w-2xl text-sm leading-relaxed text-[#57534E]">
          Book a walkthrough of school administration, academics, communication,
          fees, and transport tools in 8AM.
        </p>
        <Link
          href="/contact"
          className="inline-flex items-center justify-center rounded-xl bg-[#222222] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-black"
        >
          Book a demo
        </Link>
      </div>
    </section>
  );
}
