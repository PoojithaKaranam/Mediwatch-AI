export default function Navbar() {
  return (
    <div className="w-full bg-blue-600 text-white p-4 flex justify-between">
      <h1 className="text-xl font-bold">Mediwatch AI</h1>
      <nav className="space-x-4">
        <a href="/" className="hover:text-gray-200">Home</a>
        <a href="/demo" className="hover:text-gray-200">Demo</a>
      </nav>
    </div>
  );
}
