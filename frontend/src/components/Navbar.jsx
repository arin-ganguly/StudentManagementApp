export default function Navbar() {
  return (
    <header className="h-16 bg-white shadow flex items-center justify-between px-6 ml-64">
      <h1 className="text-xl font-semibold">Dashboard</h1>

      <div className="flex items-center gap-3">
        <img
          src="https://i.pravatar.cc/40"
          alt="profile"
          className="rounded-full"
        />
        <span className="font-medium">Mr. Smith</span>
      </div>
    </header>
  );
}
