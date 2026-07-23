export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-10 py-6">

      <h1 className="text-3xl font-bold text-blue-700">
        AI Repo Mentor
      </h1>

      <div className="space-x-6">

        <button className="font-medium hover:text-blue-600">
          Resume
        </button>

        <button className="font-medium hover:text-blue-600">
          Text Generator
        </button>

      </div>

    </nav>
  );
}