import { readFile } from "node:fs/promises";
import { join } from "node:path";

export type SalesFaqItem = {
  question: string;
  answer: string;
};

export type SalesDocument = {
  styles: string;
  bodyHtml: string;
  scriptHtml: string;
  faq: SalesFaqItem[];
};

let cachedDocument: SalesDocument | null = null;

function decodeEntities(value: string): string {
  return value
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, " ")
    .replace(/&#(\d+);/g, (_match, code: string) => String.fromCharCode(Number(code)));
}

function toPlainText(html: string): string {
  return decodeEntities(html.replace(/<[^>]*>/g, " "))
    .replace(/\s+/g, " ")
    .trim();
}

function extractFaq(bodyHtml: string): SalesFaqItem[] {
  const items: SalesFaqItem[] = [];
  const pattern =
    /<details[^>]*>\s*<summary[^>]*>([\s\S]*?)<\/summary>\s*<p[^>]*>([\s\S]*?)<\/p>\s*<\/details>/gi;

  for (const match of bodyHtml.matchAll(pattern)) {
    const question = toPlainText(match[1]);
    const answer = toPlainText(match[2]);

    if (question && answer) {
      items.push({ question, answer });
    }
  }

  return items;
}

/**
 * The "Bukky para negocios" page is authored as a standalone HTML document in
 * `content/sales-piloto.html`. It is inlined into the route at build time so
 * its content is part of the server-rendered `/es/sales` document instead of
 * living inside an iframe, where crawlers would not attribute it to the page.
 */
export async function getSalesDocument(): Promise<SalesDocument> {
  if (cachedDocument) {
    return cachedDocument;
  }

  const source = await readFile(
    join(process.cwd(), "content", "sales-piloto.html"),
    "utf8",
  );

  const styles = Array.from(
    source.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi),
  )
    .map((match) => match[1])
    .join("\n");

  const bodyMatch = source.match(/<body[^>]*>([\s\S]*)<\/body>/i);
  let bodyHtml = bodyMatch?.[1] ?? "";

  const scripts: string[] = [];
  bodyHtml = bodyHtml.replace(
    /<script[^>]*>([\s\S]*?)<\/script>/gi,
    (_full, code: string) => {
      scripts.push(code);
      return "";
    },
  );

  cachedDocument = {
    styles,
    bodyHtml,
    scriptHtml: scripts.join("\n"),
    faq: extractFaq(bodyHtml),
  };

  return cachedDocument;
}
