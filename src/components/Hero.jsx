import { motion } from "framer-motion";

function Hero() {
  return (
    <section className="min-h-screen bg-[#f8f4f0] flex items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2 }}
        className="text-center"
      >
        <p className="uppercase tracking-[6px] text-[#b08d57]">
          Together With Their Families
        </p>

        <h1 className="text-6xl md:text-8xl mt-6 font-serif text-[#3d2c2e]">
          Faizan & Tasmiya
        </h1>

        <p className="mt-6 text-lg text-gray-600">
          Invite You To Celebrate Their Wedding
        </p>

        <button className="mt-10 px-10 py-4 rounded-full border border-[#b08d57] hover:scale-105 transition">
          Open Invitation
        </button>
      </motion.div>
    </section>
  );
}

export default Hero;