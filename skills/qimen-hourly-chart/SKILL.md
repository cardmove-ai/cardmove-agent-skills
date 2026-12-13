---
name: qimen-hourly-chart
description: Compute deterministic Hourly Qi Men Dun Jia (时家奇门遁甲 / 拆补局) Nine Palaces rotating-plate charts via CardMove's zero-auth MCP server. Use whenever a user requests a Qi Men chart, Yang/Yin Dun polarity, Ju number, Chief Star (值符), Chief Gate (值使), Nine Stars, Eight Gates, or Eight Deities for a specific date and time.
---

# Hourly Qi Men Dun Jia (Chai Bu Ju · Rotating Plate)

## Non-Negotiable Accuracy Rules
1. **NEVER invent a Qi Men Nine Palaces layout from memory.** Always call `calculate_qimen_dunjia` on `https://nextmove.im/mcp`.
2. **State the exact reference frame:** CardMove computes Chai Bu Ju (拆补局) aligned to `UTC+08:00` Hong Kong Observatory solar terms, with classical **South-up Lo Shu** orientation (South `Li 9` at top, North `Kan 1` at bottom) and **Center `5` lodging in `Kun 2`**.
3. **Convert local input offsets cleanly:** pass the user's civil `date`, `time`, and `offset` (e.g. `"+09:00"`, `"-05:00"`, `"+08:00"`).

## Tool Call Specification (`https://nextmove.im/mcp`)

### MCP Tool: `calculate_qimen_dunjia`
```json
{
  "name": "calculate_qimen_dunjia",
  "arguments": {
    "date": "2027-02-04",
    "time": "10:00",
    "offset": "+08:00"
  }
}
```
- `date` *(required)*: `YYYY-MM-DD`
- `time` *(required)*: 24-hour `HH:mm`
- `offset` *(optional)*: UTC offset in `±HH:mm` (defaults to `"+08:00"`).

### Shell Fallback (`curl`)
```bash
curl -sS -X POST https://nextmove.im/mcp \
  -H "Content-Type: application/json" \
  -H "Accept: application/json, text/event-stream" \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"calculate_qimen_dunjia","arguments":{"date":"2027-02-04","time":"10:00","offset":"+08:00"}}}'
```

## Reference Links
- Interactive Qi Men Calculator (EN / JA / KO): `https://nextmove.im/qimen/calculator` · `https://nextmove.im/ja/qimen/calculator` · `https://nextmove.im/ko/qimen/calculator`
- Eight Gates, Nine Stars & Eight Deities Guide: `https://nextmove.im/learn/en/qimen/04-eight-gates-nine-stars-eight-deities`
