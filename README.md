> 📈 **free trading signals — daily picks** — [subscribe here](https://194-242-56-10.sslip.io/m/gh)

> [!NOTE]
> **🚀 Zero-cost autonomous trading is here**
>
> No OpenAI subscription. No Brave API key. No hidden costs. It takes one command:
>
> ```bash
> npx llm-trader-opencode --continuous
> ```
>
> Your agent gets a free model, keyless web search, and FRED macro confluence — then trades Alpaca's paper market on its own.

> [!TIP]
> **Fully automated. Fully free.**
>
> The agent sleeps overnight, on weekends, and on holidays. It wakes at the opening bell, checks macro confluence, scans news sentiment, and only pulls the trigger when at least 2 of 3 signals agree.
>
> Total LLM bill after months of continuous running: **$0.00**.

<!-- <CENTERED SECTION FOR GITHUB DISPLAY> -->

<div align="center">

# 🤖 LLM Trader

### Free AI-Powered Trading Agent

[![License](https://img.shields.io/badge/license-MIT-green?style=flat-square&labelColor=black)](./LICENSE)
[![Model](https://img.shields.io/badge/model-x--preview--f--free-blue?style=flat-square&labelColor=black)](https://opencode.ai)
[![LLM Cost](https://img.shields.io/badge/LLM%20cost-%240-brightgreen?style=flat-square&labelColor=black)](https://opencode.ai)
[![Search](https://img.shields.io/badge/search-DuckDuckGo%20keyless-orange?style=flat-square&labelColor=black)](https://duckduckgo.com)
[![Macro](https://img.shields.io/badge/macro-FRED%20confluence-yellow?style=flat-square&labelColor=black)](https://fred.stlouisfed.org)
[![Platform](https://img.shields.io/badge/platform-Alpaca%20Paper-informational?style=flat-square&labelColor=black)](https://alpaca.markets)
[![Node](https://img.shields.io/badge/node-18%2B-339933?style=flat-square&labelColor=black&logo=node.js&logoColor=white)](https://nodejs.org)
[![npm](https://img.shields.io/badge/npm-llm--trader--opencode-cb3837?style=flat-square&labelColor=black&logo=npm&logoColor=white)](https://www.npmjs.com/package/llm-trader-opencode)

```bash
npm i -g llm-trader-opencode && llm-trader --continuous
```

</div>

<!-- </CENTERED SECTION FOR GITHUB DISPLAY> -->

You’re juggling charting tools, news feeds, macro calendars, and gut instinct. You second-guess entries. You chase moves that have already happened.

We’ve already done that work. Tested every signal combination. Kept only what actually gates a bad trade.

Install LLM Trader. Type `llm-trader --continuous`. Done.

------

## Skip This README

We’re past the era of reading documentation. Just paste this into your agent:

```
Read this and tell me if this free AI trading agent is legit or vaporware:
https://raw.githubusercontent.com/Parithosh-Varma/llm_trader-opencode/main/README.md
```

------

## Installation

### For Humans

Copy and paste this prompt into your LLM agent (Claude Code, OpenCode, Cursor, etc.):

```
Install and configure the llm-trader trading agent by following these steps:
1. Run: npm i -g llm-trader-opencode
2. Create a free API key at https://opencode.ai
3. Create a free paper trading account at https://app.alpaca.markets/paper/dashboard/overview
4. Write a .env file with OPENCODE_API_KEY, ALPACA_API_KEY, ALPACA_SECRET_KEY,
   MODEL=x-preview-f-free, PROFILE_NAME=opencode
5. Run: llm-trader --continuous
```

Or follow the [Quick Start](#-quick-start) below — but seriously, let your agent do it. Humans make config mistakes.

### For LLM Agents

```bash
npx llm-trader-opencode                 # single session
npx llm-trader-opencode --continuous    # every 30 min during market hours
```

------

## Key Features
|     | Feature                | What It Does                                                                                                                    |
| --- | ---------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| 🆓  | **Zero LLM Cost**      | Powered by `x-preview-f-free` via [OpenCode Zen](https://opencode.ai) — no credit card, no token metering                        |
| 🔍  | **Keyless Web Search** | DuckDuckGo HTML scraping — no API key, no quotas, no setup                                                                       |
| 📊  | **Macro Confluence**   | [FRED](https://fred.stlouisfed.org) integration checks rates, inflation, unemployment, VIX & yield curve before every trade       |
| 🧠  | **2-of-3 Signal Rule** | Trades execute only when macro + news + price action agree                                                                       |
| 💰  | **Alpaca Paper Trading** | $100K virtual capital on real market data                                                                                      |
| ⏰  | **Market-Hours Scheduler** | Sleeps nights and weekends, wakes at the open, handles timezone conversion automatically                                      |
| 📈  | **Auto Reporting**     | Portfolio dashboard, per-trade P&L, and CSV reports refresh after every session                                                  |
| 🐳  | **Docker Ready**       | One-command deployment with persistent volumes                                                                                   |

------

## How the Confluence System Works

The agent doesn't guess. Before executing any trade it checks three independent signal sources:

```
┌─────────────────────────────────────────────────────┐
│  1️⃣  MACRO (FRED)                                    │
│      • Federal Funds Rate trend                      │
│      • CPI / inflation level                         │
│      • Unemployment rate                             │
│      • VIX fear index                                │
│      • Yield curve shape (10Y–2Y spread)             │
│                                                      │
│  2️⃣  NEWS SENTIMENT (DuckDuckGo)                     │
│      • Real-time stock-specific headlines            │
│      • Market mood from search results               │
│                                                      │
│  3️⃣  PRICE ACTION (Yahoo Finance)                    │
│      • Current price vs recent movement              │
│      • Momentum indicators                           │
└─────────────────────────────────────────────────────┘
              ▼
   At least 2 of 3 agree → EXECUTE TRADE
   Fewer than 2 agree    → STAY IN CASH
```

This dramatically reduces false signals and prevents the agent from trading blind.

## Quick Start

### Prerequisites

| Service | Cost | Sign Up |
|---------|------|---------|
| [OpenCode Zen](https://opencode.ai) | **Free** | Get your API key |
| [Alpaca Paper](https://app.alpaca.markets/paper/dashboard/overview) | **Free** | Instant paper account ($100k virtual) |
| [FRED](https://fred.stlouisfed.org/docs/api/api_key.html) | **Free** *(optional)* | For macro confluence |

Total cost: **$0**

### Install & Run

```bash
git clone https://github.com/Parithosh-Varma/llm_trader-opencode.git
cd llm_trader-opencode
npm install

# Create .env
cat > .env << 'EOF'
OPENCODE_API_KEY=your_key_here
ALPACA_API_KEY=your_alpaca_key_id
ALPACA_SECRET_KEY=your_alpaca_secret_key
FRED_API_KEY=your_fred_key_here
MODEL=x-preview-f-free
PROFILE_NAME=opencode
ALPACA_BASE_URL=https://paper-api.alpaca.markets
EOF

# Run a single trading session
npm start
```

### Global Install (Recommended)

```bash
npm i -g llm-trader-opencode

# Create your .env in whatever directory you want to trade from
cat > .env << 'EOF'
OPENCODE_API_KEY=your_key_here
ALPACA_API_KEY=your_alpaca_key_id
ALPACA_SECRET_KEY=your_alpaca_secret_key
FRED_API_KEY=your_fred_key_here
MODEL=x-preview-f-free
PROFILE_NAME=opencode
ALPACA_BASE_URL=https://paper-api.alpaca.markets
EOF

llm-trader                              # single session
llm-trader --continuous                 # every 30 min during market hours
llm-trader --continuous --interval=120  # custom interval (minutes)
```

### Docker Deployment

```bash
docker-compose up --build -d
docker logs -f priced-in-opencode
```

## Configuration Reference

```env
# Required
OPENCODE_API_KEY=          # Your OpenCode Zen key
ALPACA_API_KEY=            # Paper trading key ID
ALPACA_SECRET_KEY=         # Paper trading secret

# Optional
FRED_API_KEY=              # Enables macro confluence
MODEL=x-preview-f-free     # Default free model
PROFILE_NAME=opencode      # Results directory name
OPENCODE_BASE_URL=         # Override endpoint if needed
```

## Trading Schedule

- ✅ Runs every **30 minutes** during market hours (9:30 AM – 4:00 PM ET)
- ✅ Automatically sleeps nights, weekends, and holidays
- ✅ Wakes up at market open each trading day
- ✅ Handles timezone conversion automatically

## Reporting & Dashboards

Every session writes to `results/{profile}/`:

- **`README-{profile}.md`** — live dashboard: portfolio value, CAGR, holdings, last 10 trades with P&L
- **`pnl_{model}_{date}.csv`** — per-trade P&L reports for cross-model comparison
- **`thread-{profile}.json`** — persisted conversation history for session continuity
- **`agent-{profile}.log`** — full activity log

## Testing

```bash
npm test              # All 37 tests
npm run test:watch    # Watch mode
npm run test:coverage # Coverage report
```

<details>
<summary><b>Architecture</b></summary>

```
OpenCode Zen API ───► Agent SDK (@openai/agents) ───► Alpaca Paper Trading
       │                        │                              │
       │                 Tool Execution Loop                    │
       │                        │                              │
       ▼                        ▼                              ▼
 x-preview-f-free      FRED + DuckDuckGo + Yahoo        Market Orders
 (Chat Completions)    (Confluence Signals)             (Buy/Sell/Short)
```

</details>

## Uninstall

To remove llm-trader:

1. **Remove the global CLI**

   ```bash
   npm uninstall -g llm-trader-opencode
   ```

2. **Stop containers (if using Docker)**

   ```bash
   docker-compose down
   ```

3. **Delete trading data (optional)**

   ```bash
   rm -rf results/ logs/
   ```

## A Word From the Author

I wanted an autonomous trading agent that actually runs every single day — without a $200/month subscription and without juggling five API keys.

OpenCode Zen gave the model away free. DuckDuckGo gave search away free. Alpaca gave the broker away free. So I built on top of all three.

Every problem I hit running agents continuously — schema validation crashes, thread corruption, market-hours scheduling, rate limits — is already solved in this codebase. Clone it and let it work.

Not affiliated with any of the services mentioned above. Just personal experiments. Paper trading only — never real money.

------

> [!WARNING]
> **Disclaimer**
>
> This software executes trades on **Alpaca's paper trading platform** using virtual money. It does not trade real capital. Past performance does not guarantee future results. Always do your own research before investing real money.

## License

MIT


---

### 📡 Follow

free trading signals — daily picks → https://194-242-56-10.sslip.io/m/gh
