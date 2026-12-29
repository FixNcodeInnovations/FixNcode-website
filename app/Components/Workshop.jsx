"use client";

import Image from "next/image";
import { useRef, useState } from "react";

const photos = [
  ["auto-level", "Auto level opened for inspection", "An open auto level and repair tools on our workbench"],
  ["microscope", "Circuit board inspection", "A technician inspecting a circuit board under a microscope"],
  ["component", "A closer look at the components", "A metal component and shaft on the bench"],
  ["cases", "Survey equipment cases", "Two orange instrument cases in our workshop"],
];

export default function Workshop() {
  const [current, setCurrent] = useState(0);
  const viewer = useRef(null);
  const [id, label, alt] = photos[current];
  function move(step) {
    setCurrent(index => (index + step + photos.length) % photos.length);
  }
  return (
    <figure className="workshop" aria-label="Inside the FixNCode workshop">
      <button className="workshop-image" type="button" aria-label={"Enlarge photo: " + label}
        onClick={() => viewer.current.showModal()}>
        <Image key={id} src={"/photos/" + id + ".jpg"} alt={alt} fill
          sizes="(max-width: 760px) 90vw, (max-width: 1500px) 48vw, 700px" preload />
        <span aria-hidden="true">Enlarge ↗</span>
      </button>
      <dialog ref={viewer} className="photo-viewer" aria-label={label}>
        <form method="dialog"><button type="submit">Close ×</button></form>
        <Image src={"/photos/" + id + ".jpg"} alt={alt} width={1020} height={765} unoptimized />
      </dialog>
      <figcaption>
        <div aria-live="polite" aria-atomic="true">
          <span>0{current + 1} / 04</span>
          <strong>{label}</strong>
        </div>
        <button type="button" onClick={() => move(-1)} aria-label="Previous workshop photo">←</button>
        <button type="button" onClick={() => move(1)} aria-label="Next workshop photo">→</button>
      </figcaption>
    </figure>
  );
}
