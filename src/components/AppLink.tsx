import type React from "react";
import { Link as RouterLink } from "react-router-dom";

/**
 * 내부 경로에 항상 끝 슬래시("/")를 붙입니다.
 * GitHub Pages는 끝 슬래시가 없는 경로(/faq, /blog/3 등)를 301로 넘기기 때문에,
 * 내부 링크를 canonical·sitemap과 같은 꼴로 맞춰 크롤러가 리디렉션 없이 200으로 바로 오게 합니다.
 */
export function withTrailingSlash(to: string): string {
  if (!to || to === "/" || !to.startsWith("/")) return to;
  const cut = to.search(/[?#]/);
  const path = cut === -1 ? to : to.slice(0, cut);
  const rest = cut === -1 ? "" : to.slice(cut);
  return (path.endsWith("/") ? path : `${path}/`) + rest;
}

type AppLinkProps = React.ComponentProps<typeof RouterLink>;

const Link: React.FC<AppLinkProps> = (props) => {
  const to = typeof props.to === "string" ? withTrailingSlash(props.to) : props.to;
  return <RouterLink {...props} to={to} />;
};

export default Link;
