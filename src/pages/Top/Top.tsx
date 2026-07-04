import { ExternalLink, Github, GraduationCap, User, Users } from "lucide-react";
import { css } from "../../../styled-system/css";
import { contentStyles } from "../components";
import { InfoCard, NavigationCard } from "./components";

export function TopPage() {
  return (
    <main>
      <section
        className={css(contentStyles, {
          pt: { base: "44px", md: "72px" },
          pb: { base: "48px", md: "56px" },
        })}
      >
        <div
          className={css({
            display: "grid",
            gridTemplateColumns: { base: "1fr", md: "340px 1fr" },
            gap: { base: "34px", md: "88px" },
            alignItems: "center",
          })}
        >
          <img
            src="/profile.jpg"
            alt="プロフィール画像"
            className={css({
              justifySelf: { base: "center", md: "end" },
              width: { base: "210px", md: "240px" },
              aspectRatio: "1",
              objectFit: "cover",
              borderRadius: "999px",
              border: "1px solid token(colors.line)",
              boxShadow: "0 0 0 6px rgba(255, 255, 255, 0.72)",
            })}
          />
          <div>
            <p
              className={css({
                maxWidth: "760px",
                fontSize: { base: "18px", md: "20px" },
                lineHeight: "1.6",
                fontWeight: "500",
                letterSpacing: "0",
              })}
            >
              土木・建築分野を学びながら、サークル活動を通じて Webアプリケーション開発に取り組んでいます。
            </p>
            <a
              href="https://github.com/hinemosu1415"
              target="_blank"
              rel="noreferrer"
              className={css({
                mt: "32px",
                display: "inline-flex",
                minHeight: "48px",
                alignItems: "center",
                gap: "10px",
                px: "20px",
                color: "ink",
                fontSize: { base: "16px", md: "18px" },
                fontWeight: "500",
                textDecoration: "none",
                borderRadius: "6px",
                border: "1px solid token(colors.line)",
                bg: "surface",
                boxShadow: "0 2px 8px rgba(16, 24, 40, 0.04)",
                transition: "transform 160ms ease, box-shadow 160ms ease",
                _hover: {
                  transform: "translateY(-2px)",
                  boxShadow: "0 10px 24px rgba(16, 24, 40, 0.08)",
                },
              })}
            >
              <Github size={22} fill="currentColor" />
              GitHub
              <ExternalLink size={18} />
            </a>
          </div>
        </div>
      </section>

      <section
        className={css(contentStyles, {
          pb: { base: "44px", md: "56px" },
        })}
      >
        <div
          className={css({
            display: "grid",
            gridTemplateColumns: { base: "1fr", md: "repeat(3, 1fr)" },
            gap: "22px",
          })}
        >
          <InfoCard icon={<User size={32} />} label="名前" lines={["中村 宥継"]} strong />
          <InfoCard
            icon={<GraduationCap size={34} />}
            label="学歴"
            lines={["埼玉大学 工学部 /", "環境社会デザイン学科 在籍"]}
          />
          <InfoCard
            icon={<Users size={34} />}
            label="所属"
            lines={["プログラミングサークル", "Maximum 所属"]}
          />
        </div>
      </section>

      <section
        className={css(contentStyles, {
          pb: { base: "40px", md: "64px" },
        })}
      >
        <div className={css({ borderTop: "1px solid token(colors.line)", pt: { base: "32px", md: "34px" } })}>
          <div
            className={css({
              display: "grid",
              gridTemplateColumns: { base: "1fr", md: "repeat(3, 1fr)" },
              gap: "22px",
            })}
          >
            <NavigationCard to="/about" title="About" subtitle="プロフィール・スキル" />
            <NavigationCard to="/works" title="Works" subtitle="開発したプロジェクト" />
            <NavigationCard to="/articles" title="Articles" subtitle="技術記事・学習記録" />
          </div>
        </div>
      </section>
    </main>
  );
}
