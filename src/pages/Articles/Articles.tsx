import { css } from "../../../styled-system/css";
import { contentStyles } from "../components";

export function ArticlesPage() {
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
            fontSize: { base: "38px", md: "44px" },
            lineHeight: "1.1",
            fontWeight: "700",
            letterSpacing: "0",
          })}
        >
          Articles
        </h1>
        <p className={css({ mt: "12px", color: "muted", fontSize: "18px", lineHeight: "1.5" })}>
          技術記事・学習記録
        </p>
      </header>

      <section
        className={css({
          pt: { base: "32px", md: "40px" },
        })}
      >
        <p className={paragraphStyle}>現在、記事を準備中です。</p>
        <p className={paragraphStyle}>
          今後、Web開発やCTF、学習した技術についての記事を追加していく予定です。
        </p>
      </section>
    </main>
  );
}

const paragraphStyle = css({
  mb: "14px",
  fontSize: { base: "17px", md: "20px" },
  lineHeight: "1.9",
  fontWeight: "500",
  _last: {
    mb: 0,
  },
});
