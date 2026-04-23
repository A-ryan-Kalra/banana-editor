import React from "react";

function ShowBackground() {
  return (
    <div
      className="absolute inset-0 z-0"
      style={{
        backgroundImage: `
        linear-gradient(to right, #222423 1px, transparent 1px),
        linear-gradient(to bottom, #313333 1px, transparent 1px)
      `,
        backgroundSize: "72px 72px",
        WebkitMaskImage:
          "radial-gradient(ellipse 60% 60% at 50% 50%, #000 30%, transparent 70%)",
        maskImage:
          "radial-gradient(ellipse 60% 60% at 50% 50%, #000 30%, transparent 70%)",
      }}
    />
  );
}

export default ShowBackground;
