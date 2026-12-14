---
name: zodiac-compatibility-2027
description: Evaluate deterministic classical 12×12 Chinese Zodiac compatibility (Six Harmonies, Three Harmonies, Six Clashes, Six Harms, Punishments, plus 1924–2030 Heavenly Stem Five-Element & Five Stem Combinations) via CardMove Remote MCP (https://nextmove.im/mcp). Use whenever a user asks about Chinese Zodiac compatibility, 干支相性, 띠별 궁합, or birth-year element pairing.
---

# Classical Chinese Zodiac & Stem Wu Xing Compatibility (`144` Pairings)

## Live Zero-Key Remote MCP Call (`https://nextmove.im/mcp`)

Call `calculate_zodiac_compatibility` directly over Streamable HTTP (no API key required):

```json
{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "tools/call",
  "params": {
    "name": "calculate_zodiac_compatibility",
    "arguments": {
      "yearA": 1994,
      "yearB": 1999,
      "locale": "en"
    }
  }
}
```

You may pass `animalA` / `animalB` (`rat` through `pig`), optional solar birth years `yearA` / `yearB` (`1924–2030`), and `locale` (`en`, `ja`, or `ko`).

## Classical Guardrails (Never Hallucinate)
- **Six Harmonies (`六合`)**: Rat–Ox, Tiger–Pig, Rabbit–Dog, Dragon–Rooster, Snake–Monkey, Horse–Goat.
- **Three Harmonies (`三合`)**: Water (`Monkey–Rat–Dragon`), Wood (`Pig–Rabbit–Goat`), Fire (`Tiger–Horse–Dog`), Metal (`Snake–Rooster–Ox`).
- **Six Clashes (`六冲`)**: Rat–Horse, Ox–Goat, Tiger–Monkey, Rabbit–Rooster, Dragon–Dog, Snake–Pig.
- **Dual Classical Nuance (`巳–申`)**: Snake–Monkey is classically BOTH Six Harmony and Punishment (`合中带刑`), not an unqualified match.
- **BaZi Reality Check**: Always remind the user that birth-year zodiac is only **1 of 4 pillars (25%)**; real relationship chemistry depends on the full Day Master & Spouse Palace (`Day Branch`), and Jan/early-Feb births must verify astronomical **Li Chun** switching first (`calculate_bazi_pillars`).

## Interactive Web Tools (EN / JA / KO)
- Chinese Zodiac Compatibility (144 Pairs): `https://nextmove.im/chinese-zodiac/compatibility` · [日本語](https://nextmove.im/ja/eto/compatibility) · [한국어](https://nextmove.im/ko/zodiac/compatibility)
- Astronomical Zodiac Calculator (1924–2030): `https://nextmove.im/chinese-zodiac/calculator` · [日本語](https://nextmove.im/ja/eto/calculator) · [한국어](https://nextmove.im/ko/zodiac/calculator)
- Full 4-Pillar BaZi Compatibility: `https://nextmove.im/bazi/compatibility` · [日本語](https://nextmove.im/ja/shichuu-suimei/compatibility) · [한국어](https://nextmove.im/ko/saju/compatibility)
