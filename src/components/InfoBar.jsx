function InfoBar() {
  return (
    <div className="bg-white shadow-lg py-8">
      <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-6 text-center px-6">

        <div>
          <p className="text-xl">📍</p>
          <p>Sahenwa Square, Faizabad</p>
        </div>

        <div>
          <p className="text-xl">📞</p>
          <a href="tel:+917905609115">
            +91 79056 09115
          </a>
        </div>

        <div>
          <p className="text-xl">📞</p>
          <a href="tel:+918303230311">
            +91 83032 30311
          </a>
        </div>
        <div>
          <p className="text-xl">📞</p>
          <a href="tel:+917007081440">
            +91 70070 81440
          </a>
        </div>

        <div>
          <p className="text-xl">📸</p>
          <a href="#">
            @jantamarragelawn
          </a>
        </div>

      </div>
    </div>
  );
}

export default InfoBar;
