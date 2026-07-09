import { businesses } from "@/data/businesses";
import BusinessCard from "@/components/business/BusinessCard";

export default function FeaturedBusinesses() {
  return (
    <section className="bg-slate-50 py-20">
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="text-center text-4xl font-bold">
          Featured Businesses
        </h2>

        <p className="mt-4 text-center text-gray-500">
          Handpicked businesses with the highest ratings
        </p>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {businesses.map((business) => (
            <BusinessCard
              key={business.id}
              business={business}
            />
          ))}
        </div>
      </div>
    </section>
  );
}