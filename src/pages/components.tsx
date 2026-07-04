import { Link, NavLink } from "react-router-dom";
import { css } from "../../styled-system/css";

const navItems = [
  { label: "TOP", to: "/" },
  { label: "About", to: "/about" },
  { label: "Works", to: "/works" },
  { label: "Article", to: "/articles" },
];

export const contentStyles = {
  width: "100%",
  maxWidth: "960px",
  mx: "auto",
  px: { base: "10px", md: "30px" },
};

export const wideContentStyles = {
  width: "calc(100% - 60px)",
  maxWidth: "1180px",
  mx: "auto",
  px: 0,
};

export const wideContentClassName = css(wideContentStyles);

export function Header() {
  return (
    <header
      className={css({
        position: "sticky",
        top: 0,
        zIndex: 10,
        borderBottom: "1px solid token(colors.line)",
        bg: "rgba(251, 250, 248, 0.86)",
        backdropFilter: "blur(18px)",
      })}
    >
      <div
        className={css(contentStyles, {
          display: "flex",
          minHeight: { base: "72px", md: "90px" },
          alignItems: "center",
          justifyContent: "space-between",
          gap: "24px",
        })}
      >
        <Link
          to="/"
          className={css({
            color: "ink",
            fontSize: { base: "24px", md: "34px" },
            fontWeight: "650",
            lineHeight: "1",
            textDecoration: "none",
          })}
        >
          中村宥継
        </Link>
        <nav
          aria-label="Main navigation"
          className={css({
            display: "flex",
            gap: { base: "18px", sm: "44px" },
            alignItems: "center",
            overflowX: "auto",
          })}
        >
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                css({
                  position: "relative",
                  display: "inline-flex",
                  minHeight: { base: "72px", md: "90px" },
                  alignItems: "center",
                  color: "ink",
                  fontSize: { base: "16px", md: "21px" },
                  fontWeight: "500",
                  lineHeight: "1",
                  textDecoration: "none",
                  whiteSpace: "nowrap",
                  _after: {
                    content: '""',
                    position: "absolute",
                    left: 0,
                    right: 0,
                    bottom: 0,
                    height: "2px",
                    bg: isActive ? "ink" : "transparent",
                  },
                  _hover: {
                    color: "ink",
                  },
                })
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
