const images = [
  "/room.jpg",
  "/room1.jpg",
  "/room3.jpg",
  "/room4.jpg",
  "/hall.jpg"
];

function Rooms() {
  return (
    <section id="rooms" className="py-24 bg-white px-6">

      <h2 className="text-5xl font-bold text-center text-purple-800 mb-16">
        Rooms & Hall
      </h2>

      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8">

        {images.map((img, index) => (
          <div
            key={index}
            className="overflow-hidden rounded-3xl shadow-xl"
          >

            <img
              src={img}
              className="w-full h-80 object-cover hover:scale-110 transition duration-500"
            />

          </div>
        ))}

      </div>
    </section>
  );
}

export default Rooms;