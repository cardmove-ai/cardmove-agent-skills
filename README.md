# CardMove Eastern Cultural AI Agent Skills (`SKILL.md`) [![License: MIT](https://img.shields.io/badge/License-MIT-amber.svg)](LICENSE) [![DOI](https://img.shields.io/badge/Zenodo_DOI-10.5281%2Fzenodo.25019485-0077b6)](https://doi.org/10.5281/zenodo.25019485) [![MCP Ready](https://img.shields.io/badge/Remote_MCP-nextmove.im%2Fmcp-9b3a30)](https://nextmove.im/docs/en/features/open-api)

> **Stop LLMs from hallucinating Chinese calendars, BaZi Four Pillars, I Ching hexagrams, Qi Men Dun Jia charts, and 2027 Fire Goat boundaries.**
> Six zero-API-key, open-source `SKILL.md` agent skills backed by [CardMove](https://nextmove.im)'s deterministic astronomical engine (Remote MCP `v1.3.0` with **8 zero-auth tools**, audited **22/22 exact-second** on CERN Zenodo DOI [`10.5281/zenodo.25019485`](https://doi.org/10.5281/zenodo.25019485)).

Compatible with **Claude Code**, **OpenAI Codex**, **Cursor**, **Antigravity**, **Windsurf**, and any MCP-capable AI coding or personal agent.

---

## Included Skills (`6`)

| Skill | Folder | What It Prevents & Solves | Live Tool / Data Backing |
| :--- | :--- | :--- | :--- |
| **True Solar Time BaZi** | [`skills/bazi-true-solar-time`](skills/bazi-true-solar-time/SKILL.md) | Eliminates civil-clock mistakes, Tokyo-vs-Seoul 51-min solar shifts, bare `CST` ambiguity, unknown-time 12:00 guesses & autumn DST errors | `calculate_bazi_pillars`, `verify_bazi_test_vectors` (`https://nextmove.im/mcp`) |
| **64 I Ching & Fangcun Cards** | [`skills/iching-fangcun`](skills/iching-fangcun/SKILL.md) | Guarantees exact King Wen order (1–64), bottom-to-top 6-line binary lookup, trigram matching & museum-documented card artwork references | `lookup_iching_hexagram` (`https://nextmove.im/mcp`) |
| **Hourly Qi Men Dun Jia** | [`skills/qimen-hourly-chart`](skills/qimen-hourly-chart/SKILL.md) | Computes exact Chai Bu Ju South-up Nine Palaces, Yang/Yin Dun, Ju number, Chief Star (`值符`), Chief Gate (`值使`), Nine Stars, Eight Gates & Eight Deities | `calculate_qimen_dunjia` (`https://nextmove.im/mcp`) |
| **2027 Fire Goat & Solar Terms** | [`skills/almanac-2027-solar-terms`](skills/almanac-2027-solar-terms/SKILL.md) | Enforces exact-second 2027 Li Chun (`2027-02-04 09:46:18 UTC+8` / `Feb 3 20:46:18 EST` NYC — 2 days before CNY Feb 6) + daily Huangli Yi/Ji | `get_chinese_almanac` (`https://nextmove.im/mcp`) |
| **Life Kua & 2027 Flying Stars** | [`skills/fengshui-period9-2027`](skills/fengshui-period9-2027/SKILL.md) | Computes Li Chun-accurate Eight Mansions Life Kua (East/West Group + Kua 5 mapping), locks 2027 Full-Chart Fu Yin doubled stars (`9/9` Center), Tai Sui (SW) & **Three Killings in West** (`247.5°–292.5°`) | `calculate_life_kua`, `get_2027_flying_stars` (`https://nextmove.im/mcp`) |
| **Zodiac Compatibility (144 Pairs)** | [`skills/zodiac-compatibility-2027`](skills/zodiac-compatibility-2027/SKILL.md) | Computes classical Earthly Branch Six/Three Harmonies, Clashes, Harms, Punishments (including Snake–Monkey dual nuance) & 1924–2030 Five Stem Combinations | `calculate_zodiac_compatibility` (`https://nextmove.im/mcp`) |

---

## Quick Install

### 1. Connect the Zero-Auth Remote MCP Server (Works Everywhere)

Add CardMove's free Streamable HTTP MCP server (`https://nextmove.im/mcp`)—**no API key, no account required**:

```json
{
  "mcpServers": {
    "cardmove-bazi": {
      "url": "https://nextmove.im/mcp"
    }
  }
}
```

Or run locally via stdio (`npm`) or Python (`PyPI`):

```bash
# Node.js MCP CLI (stdio)
npx -y cardmove-bazi-mcp

# Python SDK & CLI
pip install cardmove-bazi
```

### 2. Install the `SKILL.md` Skills Into Your Agent

#### Claude Code / Codex / Antigravity / Cursor (Local Skills Directory)
```bash
git clone https://github.com/cardmove-ai/cardmove-agent-skills.git
cp -R cardmove-agent-skills/skills/* ~/.agents/skills/
# For Claude Code specifically:
cp -R cardmove-agent-skills/skills/* ~/.claude/skills/
```

#### Single-Skill Curl / Direct JSON-RPC Test (No Dependencies)
```bash
curl -sS -X POST https://nextmove.im/mcp \
  -H "Content-Type: application/json" \
  -H "Accept: application/json, text/event-stream" \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"calculate_bazi_pillars","arguments":{"date":"2027-02-03","time":"21:00","city":"New York"}}}'
```

---

## Ecosystem Links

- **Curated Industry Hub**: [Awesome Eastern Cultural AI](https://github.com/cardmove-ai/awesome-eastern-ai)
- **CERN Zenodo Benchmark (22 Exact-Second Vectors)**: [`bazi-true-solar-time-test-vectors`](https://github.com/lkj1998/bazi-true-solar-time-test-vectors) · DOI [`10.5281/zenodo.25019485`](https://doi.org/10.5281/zenodo.25019485)
- **Live Playground (Gradio + MCP)**: [Hugging Face Space](https://huggingface.co/spaces/cardmove/bazi-qimen-iching-mcp)
- **Open Datasets**: [Hugging Face Datasets](https://huggingface.co/datasets/cardmove/eastern-cultural-astronomical-datasets) · [CardMove Datasets Hub](https://nextmove.im/datasets)
- **Interactive Web Tools (EN / JA / KO)**: [https://nextmove.im](https://nextmove.im)

---

## License

MIT — Built by [CardMove](https://nextmove.im).
