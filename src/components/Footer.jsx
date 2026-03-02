export default function Footer() {
  return (
    <footer className="border-t border-gray-100 bg-white py-12">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <a href="#" className="text-xl font-bold tracking-tight">
              <span className="text-red-600">Migra</span>
              <span className="text-amber-500">To</span>
              <span className="text-red-600">Spain</span>
            </a>
            <p className="mt-3 text-sm text-gray-500">
              Expert visa services helping you relocate to Spain with confidence.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-gray-900">Services</h4>
            <ul className="mt-3 space-y-2">
              <li><a href="#services" className="text-sm text-gray-500 hover:text-gray-900">Digital Nomad Visa</a></li>
              <li><a href="#services" className="text-sm text-gray-500 hover:text-gray-900">Non-Lucrative Visa</a></li>
              <li><a href="#services" className="text-sm text-gray-500 hover:text-gray-900">Student Visa</a></li>
              <li><a href="#pricing" className="text-sm text-gray-500 hover:text-gray-900">Pricing</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-gray-900">Company</h4>
            <ul className="mt-3 space-y-2">
              <li><a href="#how-it-works" className="text-sm text-gray-500 hover:text-gray-900">How It Works</a></li>
              <li><a href="#faq" className="text-sm text-gray-500 hover:text-gray-900">FAQ</a></li>
              <li><a href="#contact" className="text-sm text-gray-500 hover:text-gray-900">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-gray-900">Legal</h4>
            <ul className="mt-3 space-y-2">
              <li><a href="#privacy" className="text-sm text-gray-500 hover:text-gray-900">Privacy Policy</a></li>
              <li><a href="#terms" className="text-sm text-gray-500 hover:text-gray-900">Terms of Service</a></li>
              <li><a href="#refunds" className="text-sm text-gray-500 hover:text-gray-900">Refund Policy</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-gray-100 pt-8 sm:flex-row">
          <p className="text-sm text-gray-400">
            &copy; {new Date().getFullYear()} MigraToSpain. All rights reserved.
          </p>
          <p className="text-sm text-gray-400">
            hello@migratospain.com
          </p>
        </div>
      </div>
    </footer>
  );
}
