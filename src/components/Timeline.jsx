function Timeline() {
  const events = [
    {
      title: "Engagement",
      date: "14 jan 2027",
      time: "5:00 PM",
    },
    {
      title: "Mehendi",
      date: "16 jan 2027",
      time: "07:00 PM",
    },
    {
      title: "Nikah",
      date: "17 jan 2027",
      time: "11:00 AM",
    },
  ];

  return (
    <section className="bg-[#f8f4f0] py-20 px-6">
      <div className="max-w-md mx-auto">
        <h2 className="text-4xl text-center mb-12">
          Wedding Events
        </h2>

        <div className="space-y-8">
          {events.map((event, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-3xl shadow"
            >
              <h3 className="text-2xl">
                {event.title}
              </h3>

              <p>{event.date}</p>
              <p>{event.time}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Timeline;