# ultrathink

> *"The people who are crazy enough to think they can change the world are the ones who do."*

## What Is This?

This repository embodies a philosophy of software craftsmanship—where engineering meets artistry, where code is written with intention, and where every solution should feel **inevitable**.

## The Philosophy

Read [`CLAUDE.md`](./CLAUDE.md) to understand the complete ultrathink methodology.

**Core Principles:**
- 🎯 **Think Different** — Question every assumption
- 🔍 **Obsess Over Details** — Study code like a masterpiece
- 📐 **Plan Like Da Vinci** — Architecture before implementation
- ✨ **Craft, Don't Code** — Every line should sing
- 🔄 **Iterate Relentlessly** — Refine until insanely great
- ⚡ **Simplify Ruthlessly** — Elegance through subtraction

## For AI Assistants

This repository contains guiding principles for AI-assisted development. When working in codebases that reference this philosophy:

1. Read CLAUDE.md as your foundation
2. Question assumptions before solving
3. Plan architectures visibly
4. Write code that feels inevitable
5. Test, iterate, and refine relentlessly
6. Leave everything better than you found it

## For Humans

Use this as a framework for:
- Code reviews that focus on elegance, not just correctness
- Architecture decisions that prioritize simplicity
- Development practices that marry technology with craftsmanship
- Building things that make a dent in the universe

## 📘 TypeScript Type Safety Masterclass

This repository includes a comprehensive demonstration of TypeScript type strengthening:

**Before (`src/before/`)** - Examples of weak typing:
- `any` types everywhere
- Missing return type annotations
- Loose object shapes
- No null safety
- Implicit types

**After (`src/after/`)** - Examples of strong typing:
- Zero `any` types
- Branded types for IDs
- Discriminated unions
- Comprehensive type guards
- Full null safety
- Generic utilities

**Learn More:** See [`docs/TYPING_IMPROVEMENTS.md`](./docs/TYPING_IMPROVEMENTS.md) for detailed explanations and [`src/examples/comparison.ts`](./src/examples/comparison.ts) for side-by-side comparisons.

### Quick Start

```bash
# Install dependencies
npm install

# Type-check the strong typing examples
npm run type-check

# Build the project
npm run build

# Compare weak vs strong (see errors in weak typing)
npm run type-check:before
```

---

*"Simplicity is the ultimate sophistication."*
