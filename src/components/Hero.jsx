function Hero() {
    return (
        <section
            id="home"
            className="min-h-screen flex items-center pt-24 bg-gradient-to-r from-yellow-50 to-purple-100"
        >
            <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center px-6">

                <div>
                    <h1 className="text-5xl md:text-7xl font-bold text-purple-800 leading-tight">
                        Welcome To <br />
                        Janta Marriage Lawn
                    </h1>

                    
                        <p className="mt-6 text-lg md:text-xl text-gray-700 leading-8 max-w-2xl">
                            One of the best marriage lawns in Faizabad for weddings,
                            receptions and royal celebrations.
                            Celebrate your special moments with elegance, luxury and unforgettable memories.
                            Janta Marriage Lawn offers a royal ambiance, premium decoration, delicious catering
                            and world-class hospitality for weddings, receptions and grand events.
                        </p>
                    

                    {/* <button className="mt-8 bg-yellow-500 hover:bg-yellow-600 text-black px-8 py-4 rounded-full text-lg font-semibold transition">
                        Book Now
                    </button> */}
                </div>

                <div>
                    <img
                        src="/lighting.jpg"
                        alt=""
                        className="rounded-3xl shadow-2xl"
                    />
                </div>

            </div>
        </section>
    );
}

export default Hero;