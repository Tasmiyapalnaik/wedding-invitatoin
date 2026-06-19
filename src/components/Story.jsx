function Story() {
  return (
    <section className="min-h-screen bg-[#fdf8f5] flex items-center">
      <div className="max-w-5xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">

        <div>
          <img
            src="https://images.unsplash.com/photo-1511285560929-80b456fea0bc"
            alt="Couple"
            className="rounded-3xl shadow-lg"
          />
        </div>

        <div>
          <p className="uppercase tracking-[4px] text-[#b08d57]">
            Our Story
          </p>

          <h2 className="text-5xl mt-4 font-serif">
            A Journey of Love
          </h2>

          <p className="mt-6 text-lg leading-8 text-gray-600">
            Every love story is beautiful, but ours is our favorite.
            What started as a simple meeting grew into a bond filled
            with laughter, trust, and unforgettable memories.
          </p>
        </div>

      </div>
    </section>
  );
}

export default Story;