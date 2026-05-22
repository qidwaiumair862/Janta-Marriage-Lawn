const facilities = [
  {
    title: "Lighting & Decoration",
    icon: "💡",
    image: "/lawn-main.jpg",
    desc: "Royal lighting and premium decoration."
  },
  {
    title: "Catering Service",
    icon: "🍽️",
    image: "https://media.istockphoto.com/id/650655146/photo/catering-food-wedding-event-table.jpg?s=612x612&w=0&k=20&c=ATGYgW8bM_559jJ5aUNO4HlJqpkOWUmNNMMflx5kajo=",
    desc: "Delicious multi-cuisine catering."
  },
  {
    title: "DJ & Music",
    icon: "🎶",
    image: "https://media.istockphoto.com/id/1201075450/photo/happy-people-dance-in-nightclub-party-concert.jpg?s=612x612&w=0&k=20&c=KsI0rjp4rVSTCR3ErZX0-8rBa2u0UC09tW3T7BRoRL4=",
    desc: "Professional sound and music setup."
  },
    {
    title: "Parking Area",
    icon: "🚗",
    image: "https://images.unsplash.com/photo-1506521781263-d8422e82f27a",
    desc: "Spacious and secure parking area for 200+ vehicles."
  }
];

function Facilities() {
  return (
    <section id="facilities" className="py-24 px-6">
      
      <h2 className="text-5xl font-bold text-center text-purple-800 mb-16">
        Premium Facilities
      </h2>

      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-10">

        {facilities.map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-3xl overflow-hidden shadow-xl hover:-translate-y-2 transition"
          >

            <img
              src={item.image}
              className="w-full h-72 object-cover"
            />

            <div className="p-6">
              <h3 className="text-2xl font-bold">
                {item.icon} {item.title}
              </h3>

              <p className="mt-4 text-gray-600">
                {item.desc}
              </p>
            </div>

          </div>
        ))}

      </div>
    </section>
  );
}

export default Facilities;