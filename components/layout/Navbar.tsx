export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 font-bold text-white">
            JD
          </div>

          <div>
            <h1 className="text-lg font-bold">
              JustDial
            </h1>
            <p className="text-xs text-gray-500">
              Find Local Businesses
            </p>
          </div>
        </div>

        {/* Navigation */}
        <div className="hidden gap-8 md:flex">
          <a href="#">Home</a>
          <a href="#">Categories</a>
          <a href="#">Businesses</a>
          <a href="#">About</a>
        </div>

        {/* Buttons */}
        <div className="flex gap-3">
          <button className="rounded-xl border px-4 py-2">
            Login
          </button>

          <button className="rounded-xl bg-blue-600 px-4 py-2 text-white">
            Sign Up
          </button>
        </div>
      </div>
    </nav>
  );
}