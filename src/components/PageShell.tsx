import Image from "next/image";
import s from "./PageShell.module.scss";

type Props = {
  eyebrow: string;
  title: React.ReactNode;
  lead?: string;
  children: React.ReactNode;
  prose?: boolean;
  mood?: "watch" | "cheer" | "worry" | "sleep";
};

export default function PageShell({ eyebrow, title, lead, children, prose = false, mood = "watch" }: Props) {
  return (
    <>
      <section className={s.hero}>
        <div className={`container ${s.heroIn}`}>
          <div className={s.text}>
            <span className="eyebrow" style={{ color: "var(--blue)" }}>{eyebrow}</span>
            <h1 className="h2">{title}</h1>
            {lead && <p className="lead" style={{ color: "var(--ink-muted)", maxWidth: 640 }}>{lead}</p>}
          </div>
          <Image className={s.buddy} src={`/images/buddy-volt-${{ watch: "watching", cheer: "cheering", worry: "worried", sleep: "sleeping" }[mood]}.webp`} alt="" width={135} height={135} />
        </div>
      </section>
      <div className={`container ${s.body} ${prose ? s.prose : ""}`}>{children}</div>
    </>
  );
}
