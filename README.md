# 🤖 AI Self-Healing Playwright Framework (TypeScript)

An intelligent automation framework built with:

* 🎭 Playwright
* 🧠 Groq LLM (Llama 3.1)
* 📦 Smart Selector Cache
* 🏗️ Page Object Model
* 🔥 AI-Based Locator Healing

This project automatically fixes broken selectors using AI when tests fail.

Tested on:
👉 Sauce Demo

---

# 🚀 What This Project Does

If a selector breaks:

```ts
await page.click("#wrong-login-button");
```

Instead of failing ❌

It will:

1. Detect failure
2. Capture DOM snapshot
3. Ask Groq LLM for correct selector
4. Validate it
5. Retry action
6. Save working selector to cache
7. Reuse cached selector next time

---

# 🏗️ Architecture Overview

```
tests/
  login.spec.ts
  cart.spec.ts

pages/
  LoginPage.ts
  InventoryPage.ts

helpers/
  AutoHeal.ts

src/ai/
  GroqHealAgent.ts

autoheal-cache/
  heal-cache.json
```

---

# 🧠 How It Works

## 1️⃣ Test Layer

Example:

```ts
await loginPage.login("standard_user", "secret_sauce");
```

---

## 2️⃣ Page Object Layer

Intentionally wrong selectors:

```ts
await this.healer.fill("#wrong-username-id", username);
```

---

## 3️⃣ AutoHeal Layer

AutoHeal:

* Tries original selector
* Checks cache
* Calls AI
* Validates selector
* Saves working selector

---

## 4️⃣ Groq AI Layer

GroqHealAgent:

* Extracts smart DOM snapshot
* Sends minimal DOM to Groq LLM
* Receives healed selector
* Returns to AutoHeal

---

## 5️⃣ Cache Layer

Working selectors saved to:

```
autoheal-cache/heal-cache.json
```

Next run uses cache first ⚡

---

# 🛠️ Quickstart (From Scratch)

## 1️⃣ Clone Project

```bash
git clone <your-repo-url>
cd autoheal-playwright-demo-ts
```

---

## 2️⃣ Install Dependencies

```bash
npm install
```

---

## 3️⃣ Install Playwright Browsers

```bash
npx playwright install
```

---

## 4️⃣ Setup Groq API Key

Create `.env` file in root:

```
GROQ_API_KEY=your_groq_api_key_here
```

Get API key from:
👉 Groq

---

## 5️⃣ Run Tests

### Run All Tests

```bash
npx playwright test
```

### Run Specific Test

```bash
npx playwright test tests/cart.spec.ts --headed
```

---

# 🧪 Example Test Output

```
❌ Original locator failed.
🤖 Healing with AI...
✨ Groq suggested: input[data-test="username"]
✅ Healed fill successful
📦 Cached selector saved
```

On next run:

```
📦 Using cached selector: input[data-test="username"]
✅ Cached fill successful
```

---

# 🔥 Features

✅ AI-based selector healing
✅ Token-optimized DOM snapshot
✅ Smart caching
✅ Page Object Model
✅ Scalable architecture
✅ Clean separation of concerns

---

# 🧠 What We Built (Technical Summary)

We implemented:

* Custom AutoHeal engine
* LLM-powered locator correction
* DOM filtering to avoid token overflow
* Selector validation system
* Cache-first execution strategy
* Resilient Playwright architecture

This is not basic automation.
This is intelligent automation.

---

# 📌 Future Improvements

* Multi-model support (OpenAI / Anthropic)
* Retry logic scoring
* Healing confidence ranking
* Visual diff fallback
* Parallel test healing
* Dashboard UI for healed selectors

---

# 🎯 Why This Is Powerful

Traditional automation:

> Selector breaks → Test fails

This framework:

> Selector breaks → AI fixes → Test continues

---

# 💡 Ideal For

* Demoing AI in automation
* Showcasing intelligent testing
* Research projects
* Innovation portfolios
* YouTube technical content
* Hackathons

---

# 👨‍💻 Built With

* 🎭 Playwright
* 🧠 Groq
* 🦙 Llama 3.1
* 💻 TypeScript

---

# 🏆 What Level Is This?

This is not beginner automation.

This is:

* Intermediate → Advanced Automation Engineering
* AI-Augmented Test Architecture
* Custom Framework Development
