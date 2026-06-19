import { useEffect, useRef } from "react";

function ScratchCard() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    canvas.width = 350;
    canvas.height = 200;

    // Gold layer
    ctx.fillStyle = "#d4af37";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 24px serif";
    ctx.textAlign = "center";
    ctx.fillText("Scratch Here", canvas.width / 2, 110);

    let isDrawing = false;

    const scratch = (x, y) => {
      ctx.globalCompositeOperation = "destination-out";
      ctx.beginPath();
      ctx.arc(x, y, 20, 0, Math.PI * 2);
      ctx.fill();
    };

    const getPos = (e) => {
      const rect = canvas.getBoundingClientRect();

      if (e.touches) {
        return {
          x: e.touches[0].clientX - rect.left,
          y: e.touches[0].clientY - rect.top,
        };
      }

      return {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
    };

    const start = () => (isDrawing = true);
    const end = () => (isDrawing = false);

    const move = (e) => {
      if (!isDrawing) return;

      const pos = getPos(e);
      scratch(pos.x, pos.y);
    };

    canvas.addEventListener("mousedown", start);
    canvas.addEventListener("mouseup", end);
    canvas.addEventListener("mousemove", move);

    canvas.addEventListener("touchstart", start);
    canvas.addEventListener("touchend", end);
    canvas.addEventListener("touchmove", move);

    return () => {
      canvas.removeEventListener("mousedown", start);
      canvas.removeEventListener("mouseup", end);
      canvas.removeEventListener("mousemove", move);

      canvas.removeEventListener("touchstart", start);
      canvas.removeEventListener("touchend", end);
      canvas.removeEventListener("touchmove", move);
    };
  }, []);

  return (
    <section className="min-h-screen flex items-center justify-center bg-[#fdf8f5] px-6">
      <div className="text-center">

        <p className="uppercase tracking-[5px] text-[#b08d57] mb-4">
          Save The Date
        </p>

        <div className="relative w-[350px] h-[200px] mx-auto">

          <div className="absolute inset-0 flex flex-col items-center justify-center bg-white rounded-3xl shadow-xl">
            <h2 className="text-6xl font-serif text-[#3d2c2e]">
              17
            </h2>

            <p className="text-2xl">
              January 2027
            </p>
          </div>

          <canvas
            ref={canvasRef}
            className="absolute inset-0 rounded-3xl"
          />

        </div>

      </div>
    </section>
  );
}

export default ScratchCard;