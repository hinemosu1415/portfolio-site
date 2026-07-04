import { css } from "../../../styled-system/css";
import { contentStyles } from "../components";

const skills = [
  "TypeScript",
  "React",
  "Hono",
  "Go",
  "Cloudflare D1",
  "Drizzle ORM",
  "Docker",
  "Kubernetes",
  "CTF",
  "Python",
];

const credentials = ["普通自動車第一種運転免許"];

export function AboutPage() {
  return (
    <main
      className={css(contentStyles, {
        py: { base: "40px", md: "56px" },
      })}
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
          About
        </h1>
        <p
          className={css({
            color: "muted",
            fontSize: { base: "17px", md: "18px" },
            lineHeight: "1.5",
          })}
        >
          プロフィール・スキル
        </p>
      </header>

      <section className={firstSectionStyle}>
        <h2 className={sectionTitleStyle}>Profile</h2>
        <h3
          className={css({
            mt: { base: "28px", md: "32px" },
            mb: { base: "28px", md: "36px" },
            fontSize: { base: "36px", md: "36px" },
            lineHeight: "1.15",
            fontWeight: "700",
            letterSpacing: "0",
          })}
        >
          中村 宥継
        </h3>
        <p className={paragraphStyle}>埼玉大学 工学部 環境社会デザイン学科に在籍しています。</p>
        <p className={paragraphStyle}>
          土木・建築分野を学びながら、サークル活動を通じてWebアプリケーション開発に取り組んでいます。
        </p>
      </section>

      <section className={sectionStyle}>
        <h2 className={sectionTitleStyle}>Interest</h2>
        <p className={paragraphStyle}>Webアプリケーション開発とセキュリティに興味があります。</p>
        <p className={paragraphStyle}>
          特に、TypeScript / Hono / React を用いた開発や、 CTFを通じたセキュリティ学習に取り組んでいます。
        </p>
      </section>

      <section className={sectionStyle}>
        <h2 className={sectionTitleStyle}>Skills</h2>
        <div className={css({ display: "flex", flexWrap: "wrap", gap: { base: "10px", md: "12px" } })}>
          {skills.map((skill) => (
            <span key={skill} className={skillTagStyle}>
              {skill}
            </span>
          ))}
        </div>
      </section>

      <section className={sectionStyle}>
        <h2 className={sectionTitleStyle}>Activities</h2>
        <p className={paragraphStyle}>
          プログラミングサークルで、メンバー管理アプリ、資料共有アプリ、サークル内デプロイサービスなどの
          <br className={css({ display: { base: "none", md: "block" } })} />
          開発に参加しています。
        </p>
        <p className={paragraphStyle}>また、CTF班で講義資料の作成や初心者向け演習にも取り組んでいます。</p>
      </section>

      <section className={sectionStyle}>
        <h2 className={sectionTitleStyle}>Credentials</h2>
        <p className={paragraphStyle}>基本情報技術者試験の為に勉強しています。</p>
        <ul className={credentialListStyle}>
          {credentials.map((credential) => (
            <li key={credential}>{credential}</li>
          ))}
        </ul>
      </section>
    </main>
  );
}

const sectionStyle = css({
  mt: { base: "44px", md: "56px" },
  pt: { base: "34px", md: "40px" },
  borderTop: "1px solid token(colors.line)",
});

const firstSectionStyle = css({
  mt: { base: "44px", md: "56px" },
});

const sectionTitleStyle = css({
  mb: { base: "24px", md: "28px" },
  fontSize: { base: "30px", md: "34px" },
  lineHeight: "1.2",
  fontWeight: "700",
  letterSpacing: "0",
});

const paragraphStyle = css({
  mb: "16px",
  fontSize: { base: "17px", md: "20px" },
  lineHeight: "1.9",
  fontWeight: "500",
  _last: {
    mb: 0,
  },
});

const skillTagStyle = css({
  display: "inline-flex",
  minHeight: "38px",
  minWidth: { base: "96px", md: "112px" },
  alignItems: "center",
  justifyContent: "center",
  px: { base: "16px", md: "20px" },
  color: "ink",
  fontSize: { base: "16px", md: "18px" },
  lineHeight: "1",
  border: "1px solid token(colors.line)",
  borderRadius: "8px",
  bg: "surface",
});

const credentialListStyle = css({
  pl: "22px",
  fontSize: { base: "16px", md: "18px" },
  lineHeight: "1.9",
});
