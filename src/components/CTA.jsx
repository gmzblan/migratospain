export default function CTA() {
  return (
    <section
      id="contact"
      className="bg-gradient-to-br from-red-600 to-red-700 py-20 lg:py-28"
    >
      <div className="mx-auto max-w-3xl px-6 text-center">
        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Ready to Start Your Spanish Adventure?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-red-100">
          Book a free consultation with our visa experts. We'll assess your
          situation and recommend the best visa pathway for you.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="mailto:hello@migratospain.com"
            className="rounded-full bg-white px-8 py-3.5 text-sm font-semibold text-red-700 shadow-lg transition-all hover:bg-gray-100 hover:shadow-xl"
          >
            Book Free Consultation
          </a>
          <a
            href="https://wa.me/34600000000"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-white/30 px-8 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
          >
            Chat on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
