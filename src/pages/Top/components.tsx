import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { css } from "../../../styled-system/css";

export function InfoCard({
  icon,
  label,
  lines,
  strong = false,
}: {
  icon: ReactNode;
  label: string;
  lines: string[];
  strong?: boolean;
}) {
  return (
    <div className={css(cardStyles)}>
      <div className={css({ display: "flex", alignItems: "center", gap: "26px" })}>
        <div className={roundIconStyle}>{icon}</div>
        <div>
          <p className={css({ mb: "12px", fontSize: "18px", lineHeight: "1.1" })}>{label}</p>
          <p
            className={css({
              fontSize: strong ? { base: "23px", md: "25px" } : { base: "15px", md: "16px" },
              lineHeight: "1.55",
              fontWeight: strong ? "700" : "500",
            })}
          >
            {lines.map((line) => (
              <span key={line}>
                {line}
                <br />
              </span>
            ))}
          </p>
        </div>
      </div>
    </div>
  );
}

export function NavigationCard({ to, title, subtitle }: { to: string; title: string; subtitle: string }) {
  return (
    <Link
      to={to}
      className={css(cardStyles, {
        flexDirection: "column",
        minHeight: "130px",
        alignItems: "center",
        justifyContent: "center",
        color: "ink",
        textAlign: "center",
        textDecoration: "none",
        transition: "transform 160ms ease, box-shadow 160ms ease",
        _hover: {
          transform: "translateY(-2px)",
          boxShadow: "0 12px 28px rgba(16, 24, 40, 0.08)",
        },
      })}
    >
      <p className={css({ mb: "10px", fontSize: { base: "26px", md: "30px" }, fontWeight: "700", lineHeight: "1.1" })}>
        {title} →
      </p>
      <p className={css({ fontSize: { base: "15px", md: "16px" } })}>{subtitle}</p>
    </Link>
  );
}

const cardStyles = css.raw({
  display: "flex",
  minHeight: "150px",
  p: { base: "24px", md: "30px" },
  border: "1px solid token(colors.line)",
  borderRadius: "8px",
  bg: "surface",
  boxShadow: "0 2px 10px rgba(16, 24, 40, 0.04)",
});

const roundIconStyle = css({
  display: "inline-flex",
  width: "62px",
  height: "62px",
  flex: "0 0 auto",
  alignItems: "center",
  justifyContent: "center",
  color: "ink",
  borderRadius: "999px",
  bg: "#eef1f4",
});
