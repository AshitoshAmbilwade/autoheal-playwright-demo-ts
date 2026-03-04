import { Page } from "@playwright/test";

export class GroqHealAgent {
  private apiKey: string;

  constructor() {
    if (!process.env.GROQ_API_KEY) {
      throw new Error("GROQ_API_KEY not set");
    }
    this.apiKey = process.env.GROQ_API_KEY;
  }

  async healLocator(
    page: Page,
    failedSelector: string,
    action: string
  ): Promise<string | null> {
    if (page.isClosed()) return null;

    try {
      console.log("🧠 Preparing DOM for Groq healing...");

    const dom = await page.$$eval(
  "[id], [data-test], button, input, a.shopping_cart_link",
  (els) =>
    els.map((el) => ({
      tag: el.tagName.toLowerCase(),
      id: el.id || null,
      class: el.className || null,
      name: el.getAttribute("name"),
      type: el.getAttribute("type"),
      dataTest: el.getAttribute("data-test"),
      text: el.textContent?.trim()?.slice(0, 50),
    }))
);

      const prompt = `
A Playwright locator failed.

Selector: "${failedSelector}"
Action: "${action}"

DOM Snapshot:
${JSON.stringify(dom)}

Return ONLY a valid CSS selector. No explanation.
`;

      console.log("🤖 Asking Groq...");

      const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${this.apiKey}`,
        },
        body: JSON.stringify({
          model: "llama-3.1-8b-instant",
          messages: [
  {
    role: "system",
    content: `
You are a senior Playwright automation engineer.

Your task is to fix broken selectors.

Rules:
- Return ONLY ONE valid CSS selector.
- The selector MUST exist in the provided DOM snapshot.
- Do NOT invent IDs.
- Prefer selectors in this order:
  1. id selector (#id)
  2. data-test attribute ([data-test="value"])
  3. name attribute ([name="value"])
  4. class selector (.class_name)
  5. text-based selector (button:has-text("Text"))

- Never return explanation.
- Never return multiple selectors.
- Never return invalid CSS.
- If unsure, return null.
`
  },
  { role: "user", content: prompt },
],/*  */
          temperature: 0,
        }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.log("❌ Groq API error:", errorText);
        return null;
      }

      const data: any = await response.json();

      const text = data.choices?.[0]?.message?.content?.trim();

      console.log("✨ Groq suggested:", text);

      return text || null;
    } catch (err) {
      console.log("❌ Groq healing error:", err);
      return null;
    }
  }
}