import "server-only";
import { marked } from "marked";
import sanitizeHtml from "sanitize-html";

/**
 * Markdown (bài viết, mô tả sản phẩm) -> HTML an toàn.
 * Lọc bỏ <script>, <iframe>, thuộc tính onclick=..., link javascript:...
 * để dù tài khoản quản trị bị lộ cũng không chèn được mã độc vào website (stored XSS).
 */
export async function renderMarkdown(md: string) {
  const html = await marked.parse(md || "");
  return sanitizeHtml(html, {
    allowedTags: sanitizeHtml.defaults.allowedTags.concat(["img", "h1", "h2", "del"]),
    allowedAttributes: {
      a: ["href", "title", "target", "rel"],
      img: ["src", "alt", "title", "width", "height", "loading"],
      th: ["align"],
      td: ["align"],
    },
    allowedSchemes: ["http", "https", "mailto", "tel"],
    allowedSchemesByTag: { img: ["http", "https"] },
    allowProtocolRelative: false,
    transformTags: {
      // Link ra ngoài: không cho trang đích điều khiển ngược tab của website
      a: (tagName, attribs) => ({
        tagName,
        attribs: /^https?:\/\//.test(attribs.href ?? "") ? { ...attribs, rel: "noopener noreferrer nofollow", target: "_blank" } : attribs,
      }),
    },
  });
}
