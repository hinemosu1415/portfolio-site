import { Code2, ExternalLink, Layers, List } from "lucide-react";
import type { ReactNode } from "react";
import { css } from "../../../styled-system/css";

export type Work = {
  title: string;
  status?: string;
  description: string;
  features: string[];
  languages: string[];
  stack: string[];
  href: string;
};

export function WorkCard({ work }: { work: Work }) {
  return (
    <article
      className={css({
        position: "relative",
        border: "1px solid token(colors.line)",
        borderRadius: "8px",
        bg: "surface",
        boxShadow: "0 7px 18px rgba(16, 24, 40, 0.07)",
        px: { base: "22px", md: "24px" },
        py: { base: "24px", md: "24px" },
      })}
    >
      <div className={css({ pr: !work.status ? "54px" : 0 })}>
        <div className={css({ display: "flex", alignItems: "center", gap: "14px", flexWrap: "wrap" })}>
          {!work.status ? (
            <a
              href={work.href}
              target="_blank"
              rel="noreferrer"
              className={titleLinkStyle}
            >
              {work.title}
            </a>
          ) : (
            <h2 className={titleStyle}>{work.title}</h2>
          )}
          {work.status ? <span className={statusStyle}>{work.status}</span> : null}
        </div>
        <p className={css({ mt: "14px", color: "muted", fontSize: "17px", lineHeight: "1.5" })}>{work.description}</p>
      </div>

      {!work.status ? (
        <a
          href={work.href}
          target="_blank"
          rel="noreferrer"
          aria-label={`${work.title}を開く`}
          className={linkButtonStyle}
        >
          <ExternalLink size={19} />
        </a>
      ) : null}

      <div
        className={css({
          mt: "28px",
          display: "grid",
          gridTemplateColumns: {
            base: "1fr",
            md: "1fr 1fr",
            lg: "1.15fr 0.8fr 1.35fr",
          },
          gap: { base: "22px", md: "28px" },
        })}
      >
        <WorkColumn icon={<List size={19} />} title="開発したもの">
          <ul className={css({ pl: "18px", fontSize: "16px", lineHeight: "1.65" })}>
            {work.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </WorkColumn>
        <WorkColumn icon={<Code2 size={19} />} title="使用言語">
          <TagList tags={work.languages} />
        </WorkColumn>
        <WorkColumn icon={<Layers size={19} />} title="使用技術">
          <TagList tags={work.stack} />
        </WorkColumn>
      </div>
    </article>
  );
}

function WorkColumn({ icon, title, children }: { icon: ReactNode; title: string; children: ReactNode }) {
  return (
    <section
      className={css({
        borderTop: { base: "1px solid token(colors.line)", md: "0" },
        borderLeft: { base: "0", lg: "1px solid token(colors.line)" },
        pt: { base: "18px", md: "0" },
        pl: { base: 0, lg: "28px" },
      })}
    >
      <h3
        className={css({
          mb: "12px",
          display: "flex",
          alignItems: "center",
          gap: "12px",
          fontSize: "16px",
          fontWeight: "700",
          lineHeight: "1.2",
        })}
      >
        {icon}
        {title}
      </h3>
      {children}
    </section>
  );
}

function TagList({ tags }: { tags: string[] }) {
  return (
    <div className={css({ display: "flex", flexWrap: "wrap", gap: "10px" })}>
      {tags.map((tag) => (
        <span key={tag} className={tagStyle}>
          {tag}
        </span>
      ))}
    </div>
  );
}

const statusStyle = css({
  px: "12px",
  py: "3px",
  color: "ink",
  fontSize: "14px",
  fontWeight: "700",
  lineHeight: "1.2",
  borderRadius: "6px",
  bg: "#eef1f4",
});

const titleStyle = css({
  fontSize: { base: "28px", md: "30px" },
  lineHeight: "1.1",
  fontWeight: "700",
});

const titleLinkStyle = css({
  color: "ink",
  fontSize: { base: "28px", md: "30px" },
  lineHeight: "1.1",
  fontWeight: "700",
  textDecoration: "none",
  _hover: {
    textDecoration: "underline",
    textUnderlineOffset: "4px",
  },
});

const linkButtonStyle = css({
  position: "absolute",
  top: "22px",
  right: "22px",
  display: "inline-flex",
  width: "34px",
  height: "34px",
  alignItems: "center",
  justifyContent: "center",
  color: "ink",
  borderRadius: "8px",
  border: "1px solid token(colors.line)",
  bg: "surface",
  boxShadow: "0 2px 8px rgba(16, 24, 40, 0.08)",
});

const tagStyle = css({
  display: "inline-flex",
  minHeight: "28px",
  alignItems: "center",
  px: { base: "12px", md: "16px" },
  color: "ink",
  fontSize: { base: "14px", md: "15px" },
  lineHeight: "1",
  border: "1px solid token(colors.line)",
  borderRadius: "999px",
  bg: "#f5f6f7",
});
