import Image from "next/image";
import { getProject } from "../../data/projects";

export default function BVPreview() {
  const project = getProject("bv-accountability");

  return (
    <div className="relative overflow-hidden rounded-[2rem] border border-ink/10 bg-sand py-[10%] pl-[5%]">
      <div className="w-[85%] overflow-hidden rounded-[1vw] border border-ink/20 bg-raised shadow-xl">
        <div className="flex gap-1 bg-surface p-[1.5%]" aria-hidden="true">
          {[1, 2, 3].map((dot) => (
            <span key={dot} className="w-[1%] aspect-square rounded-full bg-ink/25" />
          ))}
        </div>
        <Image src={project.featuredImage!} width={1440} height={900} alt={project.imageAlt!}
          sizes="(max-width: 768px) 80vw, 70vw" className="w-full" />
      </div>
      <Image src="/work/bv-mobile.webp" width={780} height={1688}
        alt="Mobile homepage with the Let’s talk button above a fountain pen and notebook"
        sizes="20vw"
        className="absolute right-[5%] bottom-[7%] w-[21%] rounded-[12%/6%] border-[clamp(2px,0.4vw,7px)] border-ink shadow-xl" />
    </div>
  );
}
