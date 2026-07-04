import { css, cx } from "../../../styled-system/css";
import { wideContentClassName } from "../components";
import { WorkCard, type Work } from "./components";

const works: Work[] = [
  {
    title: "IDP",
    description: "サークルメンバー管理アプリ",
    features: ["サークルメンバー公開API作成", "活動費未払い者を自動BAN機能"],
    languages: ["TypeScript", "TSX"],
    stack: ["Hono", "React", "Drizzle ORM", "Cloudflare D1"],
    href: "https://id.maximum.vc/oauth-apps",
  },
  {
    title: "Course",
    description: "サークル内資料共有アプリ",
    features: ["IDPの公開APIと連携した著者表示機能"],
    languages: ["TypeScript", "TSX"],
    stack: ["Hono", "React", "Drizzle ORM", "Cloudflare D1"],
    href: "https://course.maximum.vc/",
  },
  {
    title: "Maxicloud",
    status: "未公開",
    description: "サークル内サーバーを使ったデプロイサービス",
    features: ["PRが立ったらPreview環境を立ち上げる機能"],
    languages: ["TypeScript", "Go", "TSX"],
    stack: ["Hono", "React", "Kubernetes", "Docker"],
    href: "https://github.com/hinemosu1415/maxicloud",
  },
];

export function WorksPage() {
  return (
    <main
      className={cx(
        wideContentClassName,
        css({
          py: { base: "40px", md: "56px" },
        }),
      )}
    >
      <header
        className={css({
          pb: "24px",
          borderBottom: "1px solid token(colors.line)",
        })}
      >
        <h1
          className={css({
            mb: "12px",
            fontSize: { base: "38px", md: "44px" },
            lineHeight: "1.1",
            fontWeight: "700",
            letterSpacing: "0",
          })}
        >
          Works
        </h1>
        <p className={css({ color: "muted", fontSize: { base: "17px", md: "18px" } })}>携わったプロジェクト</p>
      </header>

      <div className={css({ display: "grid", gap: "12px", pt: "24px" })}>
        {works.map((work) => (
          <WorkCard key={work.title} work={work} />
        ))}
      </div>
    </main>
  );
}
