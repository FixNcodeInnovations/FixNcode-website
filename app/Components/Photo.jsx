import Image from "next/image";

export const servicePhotos = {
  software: "546819",
  "survey-equipment": "3912981",
  hardware: "2582937",
  "graphic-design": "196644",
  automotive: "3806249",
};

export default function Photo({ id, sizes = "(max-width: 850px) 90vw, (max-width: 1600px) 40vw, 640px", preload = false }) {
  return (
    <div className="editorial-photo">
      <Image src={"/photos/" + id + ".jpg"} alt="" fill sizes={sizes} preload={preload} />
    </div>
  );
}
