function BookingForm() {
    return (
        <section className="py-24 px-6 bg-black text-white">

            <div className="max-w-3xl mx-auto">

                {/* Heading */}
                <div className="text-center mb-14">

                    <h2 className="text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-red-500 via-red-400 to-orange-400 bg-clip-text text-transparent">
                        Book Your Event
                    </h2>

                    <p className="mt-6 text-lg text-gray-300 max-w-2xl mx-auto leading-8">
                        Make your special day unforgettable with luxury decoration,
                        premium hospitality and royal celebration vibes.
                    </p>

                </div>

                {/* Form Box */}
                <div className="bg-gradient-to-br from-zinc-900 to-black border border-red-500/20 rounded-[35px] p-8 md:p-12 shadow-[0_0_60px_rgba(255,0,0,0.15)]">

                    <form
                        action="https://formspree.io/f/YOUR_FORM_ID"
                        method="POST"
                        className="space-y-7"
                    >

                        {/* Name */}
                        <div>
                            <label className="block mb-3 text-red-400 font-semibold text-lg">
                                Full Name
                            </label>

                            <input
                                type="text"
                                name="name"
                                placeholder="Enter your full name"
                                required
                                className="w-full bg-black/60 border border-zinc-700 focus:border-red-500 focus:ring-4 focus:ring-red-500/20 outline-none rounded-2xl px-5 py-4 text-lg transition"
                            />
                        </div>

                        {/* Phone */}
                        <div>
                            <label className="block mb-3 text-red-400 font-semibold text-lg">
                                Mobile Number
                            </label>

                            {/* <input
                type="tel"
                name="phone"
                placeholder="Enter mobile number"
                required
                className="w-full bg-black/60 border border-zinc-700 focus:border-red-500 focus:ring-4 focus:ring-red-500/20 outline-none rounded-2xl px-5 py-4 text-lg transition"
              /> */}
                            <input
                                type="tel"
                                name="phone"
                                placeholder="Enter mobile number"
                                required
                                maxLength="10"
                                pattern="[0-9]{10}"
                                inputMode="numeric"
                                onInput={(e) => {
                                    e.target.value = e.target.value.replace(/[^0-9]/g, "");
                                }}
                                className="w-full bg-black/60 border border-zinc-700 focus:border-red-500 focus:ring-4 focus:ring-red-500/20 outline-none rounded-2xl px-5 py-4 text-lg transition"
                            />
                        </div>

                        {/* Date */}
                        <div>
                            <label className="block mb-3 text-red-400 font-semibold text-lg">
                                Event Date
                            </label>

                            <input
                                type="date"
                                name="date"
                                required
                                className="w-full bg-black/60 border border-zinc-700 focus:border-red-500 focus:ring-4 focus:ring-red-500/20 outline-none rounded-2xl px-5 py-4 text-lg transition"
                            />
                        </div>

                        {/* Event */}
                        <div>
                            <label className="block mb-3 text-red-400 font-semibold text-lg">
                                Event Type
                            </label>

                            <select
                                name="event"
                                className="w-full bg-black/60 border border-zinc-700 focus:border-red-500 focus:ring-4 focus:ring-red-500/20 outline-none rounded-2xl px-5 py-4 text-lg transition"
                            >
                                <option>Wedding</option>
                                <option>Reception</option>
                                <option>Engagement</option>
                                <option>Birthday Party</option>
                                <option>Corporate Event</option>
                            </select>
                        </div>

                        {/* Guests */}
                        <div>
                            <label className="block mb-3 text-red-400 font-semibold text-lg">
                                Number Of Guests
                            </label>

                            <input
                                type="number"
                                name="guests"
                                placeholder="Approx guests"
                                className="w-full bg-black/60 border border-zinc-700 focus:border-red-500 focus:ring-4 focus:ring-red-500/20 outline-none rounded-2xl px-5 py-4 text-lg transition"
                            />
                        </div>

                        {/* Message */}
                        <div>
                            <label className="block mb-3 text-red-400 font-semibold text-lg">
                                Additional Details
                            </label>

                            <textarea
                                name="message"
                                rows="5"
                                placeholder="Tell us about your event..."
                                className="w-full bg-black/60 border border-zinc-700 focus:border-red-500 focus:ring-4 focus:ring-red-500/20 outline-none rounded-2xl px-5 py-4 text-lg resize-none transition"
                            ></textarea>
                        </div>

                        {/* Button */}
                        <button
                            type="submit"
                            className="w-full bg-gradient-to-r from-red-600 to-red-800 hover:from-red-500 hover:to-red-700 py-5 rounded-2xl text-xl font-bold tracking-wide transition duration-300 hover:scale-[1.02] shadow-[0_0_30px_rgba(255,0,0,0.4)]"
                        >
                            Submit Booking Request 🔥
                        </button>

                    </form>

                </div>

            </div>

        </section>
    );
}

export default BookingForm;