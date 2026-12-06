import type { Faq } from "@/content/faq";
import s from "./FaqList.module.scss";

export default function FaqList({ items, grouped = false }: { items: Faq[]; grouped?: boolean }) {
  const groups = grouped ? Array.from(new Set(items.map((i) => i.group))) : [""];
  return (
    <div className={s.list}>
      {groups.map((g) => (
        <div key={g || "all"} className={s.group}>
          {g && <h2 className={`eyebrow ${s.gh}`}>{g}</h2>}
          {items
            .filter((i) => !g || i.group === g)
            .map((i) => (
              <details key={i.q} className={s.item} data-reveal>
                <summary>
                  <span>{i.q}</span>
                  <span className={s.plus} aria-hidden="true" />
                </summary>
                <div className={s.body}>
                  <p>{i.a}</p>
                </div>
              </details>
            ))}
        </div>
      ))}
    </div>
  );
}
