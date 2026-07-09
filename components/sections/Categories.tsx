import { categories } from "@/data/categories";

export default function Categories() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="text-center text-4xl font-bold text-slate-900">
          Popular Categories
        </h2>

        <p className="mt-4 text-center text-slate-500">
          Explore businesses by category
        </p>

        <div className="mt-12 grid grid-cols-2 gap-6 md:grid-cols-4">
          {categories.map((category) => {
            const Icon = category.icon;

            return (
              <div
                key={category.name}
                className="cursor-pointer rounded-2xl border bg-white p-6 text-center shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100">
                  <Icon className="h-8 w-8 text-blue-600" />
                </div>

                <h3 className="mt-5 text-lg font-semibold">
                  {category.name}
                </h3>

                <p className="mt-2 text-sm text-slate-500">
                  {category.count} Businesses
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}