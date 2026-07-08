"use client";

export default function NeuralCore() {
  return (
    <div className="relative mt-20 flex h-72 w-72 items-center justify-center">


      {/* Outer Ring */}
      <div
        className="
        absolute
        h-72
        w-72
        rounded-full
        border
        border-cyan-400/30
        animate-spin
        "
        style={{
          animationDuration: "12s",
        }}
      />


      {/* Middle Ring */}
      <div
        className="
        absolute
        h-56
        w-56
        rounded-full
        border
        border-purple-400/40
        animate-spin
        "
        style={{
          animationDuration: "8s",
          animationDirection: "reverse",
        }}
      />


      {/* Core */}
      <div
        className="
        relative
        h-36
        w-36
        rounded-full

        bg-gradient-to-br
        from-cyan-400
        via-blue-500
        to-purple-600

        shadow-[0_0_80px_rgba(0,220,255,0.8)]

        animate-pulse

        flex
        items-center
        justify-center
        "
      >

        <span
          className="
          text-4xl
          "
        >
          🧠
        </span>

      </div>


      {/* Floating nodes */}
      <span className="
        absolute
        top-0
        h-3
        w-3
        rounded-full
        bg-cyan-400
        animate-pulse
      "/>


      <span className="
        absolute
        bottom-0
        h-3
        w-3
        rounded-full
        bg-purple-400
        animate-pulse
      "/>


      <span className="
        absolute
        left-0
        h-3
        w-3
        rounded-full
        bg-blue-400
        animate-pulse
      "/>


      <span className="
        absolute
        right-0
        h-3
        w-3
        rounded-full
        bg-cyan-300
        animate-pulse
      "/>


    </div>
  );
}