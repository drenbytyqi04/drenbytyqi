import Image from "next/image";
import type { Dictionary } from "@/dictionaries";
import type { Project } from "@/lib/site";

function Mockup({ accent }: { accent: string }) {
  return (
    <div className="lp">
      <div className="s">
        <div>
          <b style={{ background: accent, width: "75%" }} />
          <u />
          <u style={{ width: "70%" }} />
          <u style={{ width: "80%" }} />
          <b style={{ background: accent, width: "38%", height: "10%", borderRadius: 99 }} />
        </div>
        <div style={{ background: accent, opacity: 0.2, borderRadius: 6 }} />
      </div>
      <div className="k" />
    </div>
  );
}

export function ProjectRow({ project: p, t }: { project: Project; t: Dictionary["work"] }) {
  const body = (
    <>
      <div>
        <h3>{p.title}</h3>
        <div className="cs">{p.url ? `${t.visit} ↗` : t.soon}</div>
        <div className="tags">
          {p.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
      </div>
      <div className="ph" style={{ background: p.bg }}>
        {p.image ? (
          <Image src={p.image} alt={p.title} fill sizes="(max-width: 760px) 92vw, 640px" />
        ) : (
          <Mockup accent={p.accent} />
        )}
      </div>
    </>
  );

  return p.url ? (
    <a className="pr rv" href={p.url} target="_blank" rel="noopener noreferrer">
      {body}
    </a>
  ) : (
    <div className="pr rv">{body}</div>
  );
}
