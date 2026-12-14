import { ventures } from "@/lib/siteData";

export default function Ventures() {
  return (
    <section id="ventures" className="section ventures">
      <div className="wrap">
        <div className="section-head">
          <h2 className="h2">Built across different worlds.</h2>
          <p className="lead">
            Different industries. One consistent belief: build thoughtfully,
            execute with intent and create value that lasts.
          </p>
        </div>

        <ul className="venture-list">
          {ventures.map((v) => (
            <li key={v.name} className="venture">
              <span className="venture-sector">{v.sector}</span>
              <h3 className="venture-name">{v.name}</h3>
              <p className="venture-text">{v.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
