function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-lg shadow-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">

        <h1 className="text-2xl font-bold text-purple-700">
          Janta Marriage Lawn
        </h1>

        <ul className="hidden md:flex gap-8 font-medium">
          <li><a href="#home">Home</a></li>
          <li><a href="#facilities">Facilities</a></li>
          <li><a href="#rooms">Rooms</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>

      </div>
    </nav>
  );
}

export default Navbar;