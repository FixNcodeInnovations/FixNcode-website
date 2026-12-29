import Image from "next/image";

export default function TeamPortrait({ member }) {
  return member.isAsset ? (
    <div className="portrait" style={{ "--portrait-scale": member.portraitScale ?? 1 }}>
      <Image
        src={member.image}
        alt=""
        fill
        sizes={member.portraitScale
          ? "(max-width: 560px) 90vw, (max-width: 900px) 72vw, (max-width: 1600px) 53vw, 810px"
          : "(max-width: 560px) 90vw, (max-width: 900px) 45vw, (max-width: 1600px) 32vw, 480px"}
      />
    </div>
  ) : (
    <div className="portrait initials" aria-hidden="true">{member.name.split(" ").map((name) => name[0]).join("")}</div>
  );
}
