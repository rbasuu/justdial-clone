import Image from "next/image";

type Business = {
  id: number;
  name: string;
  category: string;
  rating: number;
  reviews: number;
  image: string;
  address: string;
  open: boolean;
};

type BusinessCardProps = {
  business: Business;
};

export default function BusinessCard({
  business,
}: BusinessCardProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      {/* Business Image */}
      <div className="relative h-56 w-full">
        <Image
          src={business.image}
          alt={business.name}
          fill
          className="object-cover"
        />
      </div>

      {/* Business Info */}
      <div className="p-5">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-bold text-slate-900">
            {business.name}
          </h3>

          <span className="rounded-lg bg-green-600 px-2 py-1 text-sm font-semibold text-white">
            ⭐ {business.rating}
          </span>
        </div>

        <p className="mt-2 text-gray-500">
          {business.category}
        </p>

        <p className="mt-1 text-sm text-gray-400">
          📍 {business.address}
        </p>

        <p className="mt-3 text-sm">
          {business.open ? (
            <span className="font-medium text-green-600">
              ● Open Now
            </span>
          ) : (
            <span className="font-medium text-red-500">
              ● Closed
            </span>
          )}
        </p>

        <div className="mt-6 flex gap-3">
          <button className="flex-1 rounded-xl bg-blue-600 py-2 text-white transition hover:bg-blue-700">
            Call
          </button>

          <button className="flex-1 rounded-xl border border-gray-300 py-2 transition hover:bg-gray-100">
            Details
          </button>
        </div>
      </div>
    </div>
  );
}