function Footer() {
  return (
    <footer
      id="contact"
      className="bg-black text-white py-16 px-6"
    >
      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-10">

        <div>
          <h3 className="text-2xl font-bold mb-4">
            Janta Marriage Lawn
          </h3>

          <p className="text-gray-400">
            Premium wedding venue in Faizabad,
            Uttar Pradesh.
          </p>
        </div>

        <div>
          <h3 className="text-2xl font-bold mb-4">
            Contact
          </h3>

          <p>+91 79056 09115</p>
          <p>+91 83032 30311</p>
          <p>+91 70070 81440</p>
        </div>

        <div>
          <h3 className="text-2xl font-bold mb-4">
            Location
          </h3>

          <p>Sahenwa Square, Faizabad</p>
        </div>

      </div>

      <p className="text-center text-gray-500 mt-10">
        © 2026 Janta Marriage Lawn
      </p>
    </footer>
  );
}

export default Footer;
