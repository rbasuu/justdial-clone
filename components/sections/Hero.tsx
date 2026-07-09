import { Search, MapPin } from "lucide-react";

export default function Hero() {
  return (
    <section className="bg-slate-50">
      <div className="mx-auto flex min-h-[85vh] max-w-7xl flex-col items-center justify-center px-6 text-center">
        <span className="mb-4 rounded-full bg-blue-100 px-4 py-2 text-sm font-medium text-blue-700">
          Discover 10,000+ Local Businesses
        </span>

        <h1 className="max-w-4xl text-5xl font-extrabold leading-tight text-slate-900 md:text-7xl">
          Find the Best
          <span className="text-blue-600"> Local Businesses </span>
          Around You
        </h1>

        <p className="mt-6 max-w-2xl text-lg text-slate-600">
          Restaurants, salons, hospitals, mechanics, gyms and thousands
          of trusted local services—all in one place.
        </p>

        {/* Search Box */}
        <div className="mt-10 flex w-full max-w-4xl flex-col gap-4 rounded-2xl bg-white p-3 shadow-lg md:flex-row">
          <div className="flex flex-1 items-center gap-3 rounded-xl border px-4 py-3">
            <MapPin className="h-5 w-5 text-blue-600" />
            <input
              type="text"
              placeholder="Your Location"
              className="w-full outline-none"
            />
          </div>

          <div className="flex flex-[2] items-center gap-3 rounded-xl border px-4 py-3">
            <Search className="h-5 w-5 text-blue-600" />
            <input
              type="text"
              placeholder="Search for restaurants, salons, doctors..."
              className="w-full outline-none"
            />
          </div>

          <button className="rounded-xl bg-blue-600 px-8 py-3 font-semibold text-white transition hover:bg-blue-700">
            Search
          </button>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {[
            "Restaurants",
            "Doctors",
            "Hotels",
            "Salons",
            "Gyms",
            "Electricians",
          ].map((item) => (
            <button
              key={item}
              className="rounded-full border bg-white px-5 py-2 text-sm transition hover:border-blue-600 hover:text-blue-600"
            >
              {item}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}