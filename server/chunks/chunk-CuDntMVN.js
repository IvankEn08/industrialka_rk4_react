import { jsx, jsxs } from "react/jsx-runtime";
/* empty css               */
import { usePageContext } from "vike-react/usePageContext";
const logoUrl = "/assets/static/logo.DLJJsk-H.svg";
function HeadDefault() {
  return /* @__PURE__ */ jsx("link", { rel: "icon", href: logoUrl });
}
const import4 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: HeadDefault
}, Symbol.toStringTag, { value: "Module" }));
function Link({ href, children }) {
  const pageContext = usePageContext();
  const { urlPathname } = pageContext;
  const isActive = href === "/" ? urlPathname === href : urlPathname.startsWith(href);
  return /* @__PURE__ */ jsx("a", { href, className: isActive ? "is-active" : void 0, children });
}
function Layout({ children }) {
  return /* @__PURE__ */ jsxs(
    "div",
    {
      style: {
        display: "flex",
        maxWidth: 900,
        margin: "auto"
      },
      children: [
        /* @__PURE__ */ jsxs(Sidebar, { children: [
          /* @__PURE__ */ jsx(Logo, {}),
          /* @__PURE__ */ jsx(Link, { href: "/", children: "Welcome" }),
          /* @__PURE__ */ jsx(Link, { href: "/todo", children: "Todo" }),
          /* @__PURE__ */ jsx(Link, { href: "/star-wars", children: "Data Fetching" })
        ] }),
        /* @__PURE__ */ jsx(Content, { children })
      ]
    }
  );
}
function Sidebar({ children }) {
  return /* @__PURE__ */ jsx(
    "div",
    {
      id: "sidebar",
      style: {
        padding: 20,
        flexShrink: 0,
        display: "flex",
        flexDirection: "column",
        lineHeight: "1.8em",
        borderRight: "2px solid #eee"
      },
      children
    }
  );
}
function Content({ children }) {
  return /* @__PURE__ */ jsx("div", { id: "page-container", children: /* @__PURE__ */ jsx(
    "div",
    {
      id: "page-content",
      style: {
        padding: 20,
        paddingBottom: 50,
        minHeight: "100vh"
      },
      children
    }
  ) });
}
function Logo() {
  return /* @__PURE__ */ jsx(
    "div",
    {
      style: {
        marginTop: 20,
        marginBottom: 10
      },
      children: /* @__PURE__ */ jsx("a", { href: "/", children: /* @__PURE__ */ jsx("img", { src: logoUrl, height: 64, width: 64, alt: "logo" }) })
    }
  );
}
const import5 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Layout
}, Symbol.toStringTag, { value: "Module" }));
export {
  import4 as a,
  import5 as i
};
