"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import station from "../../public/station-service.jpg";

const parts = [
  { name: "Instrument frame", x: "19%", y: "51%", detail: "The frame holds the telescope and its rotating axis in alignment." },
  { name: "Rotating assembly", x: "70%", y: "44%", detail: "The rotating assembly lets the instrument turn to measure angles." },
  { name: "Display and keypad", x: "61%", y: "74%", detail: "The operator enters settings and reads measurements here." },
];

export default function Instrument() {
  const [active, setActive] = useState(null);
  const reduced = useReducedMotion();
  return (
    <figure className="instrument">
      <div className="bench">
        <Image src={station} alt="Survey instrument dismantled into its frame, rotating assembly and display on a workbench" preload unoptimized />
        {parts.map(part => (
          <button key={part.name} type="button" className="pin"
            style={{ left: part.x, top: part.y }} aria-label={part.name}
            aria-pressed={active === part}
            onClick={() => setActive(active === part ? null : part)}>
            <span aria-hidden="true">+</span>
          </button>
        ))}
      </div>
      <figcaption>
        <div aria-live="polite">
          <motion.div key={active?.name || "overview"} initial={reduced ? false : { y: 5 }}
            animate={{ y: 0 }} transition={{ duration: 0.24 }}>
            <strong>{active?.name || "Inside a survey instrument"}</strong>
            <p>{active?.detail || "Select a + to explore the parts."}</p>
          </motion.div>
        </div>
        <a href="https://www.sttl-topographie.com/content/42-entretien-reparation" target="_blank" rel="noreferrer">Photo by STTL ↗</a>
      </figcaption>
    </figure>
  );
}
