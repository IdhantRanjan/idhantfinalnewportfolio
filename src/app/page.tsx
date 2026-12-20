import Link from "next/link";
import home from "@/data/home.json";

type Block =
  | { type: "p"; html: string; cls?: string }
  | { type: "ul"; items: string[] };

export default function Home() {
  const blocks = home.blocks as Block[];
  return (
    <main>
      <div className="head">
        <p className="name">Idhant Ranjan</p>
        <nav className="nav">
          <Link href="/writing">Writing</Link>
          <Link href="/previously">Other</Link>
        </nav>
      </div>

      {blocks.map((b, i) =>
        b.type === "ul" ? (
          <ul key={i}>
            {b.items.map((item, j) => (
              <li key={j} dangerouslySetInnerHTML={{ __html: item }} />
            ))}
          </ul>
        ) : (
          <p
            key={i}
            className={b.cls}
            dangerouslySetInnerHTML={{ __html: b.html }}
          />
        )
      )}

      <section className="links">
        <p>
          <a href="mailto:idhant@duetlabs.co">Email</a>
        </p>
        <p>
          <a href="https://github.com/IdhantRanjan">Github</a>
        </p>
        <p>
          <a href="https://www.linkedin.com/in/idhant-ranjan-078104254">LinkedIn</a>
        </p>
        <p>
          <a href="https://scholar.google.com/citations?user=Hh1nMCkAAAAJ&hl=en">
            Scholar
          </a>
        </p>
      </section>
    </main>
  );
}
