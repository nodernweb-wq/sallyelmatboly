import Icon from "./Icon";

export default function Head({ eyebrow, icon, title, sub, id }) {
  return (
    <div className="rv">
      <p className="eyebrow"><Icon n={icon} className="h-4 w-4" />{eyebrow}</p>
      <h2 id={id} className="h2">{title}</h2>
      {sub && <p className="mt-2 text-[13.5px] leading-relaxed text-muted">{sub}</p>}
    </div>
  );
}
