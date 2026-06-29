import Link from 'next/link';
import Navbar from '@/components/Navbar';

export default function LandingPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <section className="bg-gradient-to-br from-rose-600 to-rose-800 text-white py-24 px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">Find Your Life Partner</h1>
          <p className="text-rose-100 text-lg mb-8 max-w-xl mx-auto">
            Connect with thousands of verified profiles. Begin your journey to a meaningful relationship.
          </p>
          <div className="flex justify-center gap-4">
            <Link href="/register"
              className="rounded-full bg-white text-rose-600 px-8 py-3 font-semibold hover:bg-rose-50">
              Get Started Free
            </Link>
            <Link href="/login"
              className="rounded-full border-2 border-white text-white px-8 py-3 font-semibold hover:bg-rose-700">
              Login
            </Link>
          </div>
        </section>

        <section className="py-16 px-4">
          <div className="mx-auto max-w-4xl grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
            {[
              { title: 'Create Profile', desc: 'Share your story, preferences, and what you\'re looking for.' },
              { title: 'Browse Matches', desc: 'Discover profiles filtered by religion, age, location, and more.' },
              { title: 'Send Interest', desc: 'Express your interest and connect with compatible profiles.' },
            ].map((step) => (
              <div key={step.title} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <h3 className="text-lg font-semibold text-rose-600 mb-2">{step.title}</h3>
                <p className="text-sm text-gray-500">{step.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
