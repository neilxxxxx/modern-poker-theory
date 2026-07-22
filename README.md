# MPT Academy — Modern Poker Theory Interactive Course

An interactive web application that teaches *Modern Poker Theory* by Michael Acevedo to complete beginners — no prior poker or card-game experience required.

![MPT Academy](docs/front.jpg)

## Inspiration

This project was inspired by the YouTube video **"Why Reading Most Books Is A Waste Of Time"** by Chamath Palihapitiya:

> [https://www.youtube.com/watch?v=N9iLEhievoM](https://www.youtube.com/watch?v=N9iLEhievoM)

In the video, **[Modern Poker Theory: Building an unbeatable strategy based on GTO principles](https://www.simonandschuster.com/books/Modern-Poker-Theory/Michael-Acevedo/9781909457898)** by **Michael Acevedo** is mentioned as one of the few books genuinely worth your time — a rigorous, math-grounded guide to No-Limit Hold'em built around Game Theory Optimal play.

This app takes that book's core ideas and turns them into a gamified, interactive learning experience anyone can start from zero.

## Screenshots

![Learning Modules](docs/learning_modules.jpg)

![Interactive Tools](docs/interactive_tools.jpg)

![Progress Tracker](docs/progress_tracker.jpg)

## What You'll Learn

The course follows Acevedo's framework across 9 progressive modules:

| Module | Topic | Belt |
|--------|-------|------|
| 1 | The Poker Universe — deck, hand rankings, table positions | White |
| 2 | The Information Game — range thinking, the 13×13 grid | Blue |
| 3 | Counting What Matters — combinatorics, EV, pot odds, MDF, equity & outs | Blue |
| 4 | Position Power — BTN hierarchy, opening ranges, preflop charts, stack depth | Purple |
| 5 | Reading the Board — static vs dynamic, range vs nut advantage, equity buckets | Purple |
| 6 | Betting Language — bet sizing, c-betting, 7 reasons to bet, 3-bet pot postflop | Brown |
| 7 | The Full Game — turn/river play, bluff selection, multiway pots, hand review | Brown |
| 8 | Exploit Mode — the exploitation matrix, population leaks, bankroll & variance | Black |
| 9 | The Study Table — solver literacy, push/fold, game selection, mental game, study routines | Black |
| 10 | The Mathematics of Poker — extensive form games, indifference proofs, minimax theorem, MDF/alpha derivations, Nash existence, clairvoyance game, CFR | Black |

## Features

- **50+ interactive lessons** with playing card displays, position diagrams, and the 13×13 range grid
- **Worked examples** — step-by-step EV calculations, pot odds decisions, and scenario walkthroughs
- **Preflop range charts** — interactive range grids for UTG, BTN, and BB positions
- **Quiz system** with 90+ questions across three types: multiple choice, board classification, and numeric calculation
- **Interactive tools**: Pot Odds Calculator, EV Calculator, Range Builder
- **Reference Glossary** (`/reference`) — searchable index of 200+ key terms, filterable by module
- **Proof-level game theory** — Module 10 includes formal proofs of the Indifference Principle, von Neumann's Minimax Theorem, MDF/alpha derivations, Nash existence, and Counterfactual Regret Minimization convergence
- **Gamification**: XP, 7 levels (Fish → Poker Theorist), 14 badges, daily streak tracking
- **Progress persistence** via localStorage for trial usage and server-backed accounts for invited learners

## Language Support / 语言支持

The app supports English and Simplified Chinese. On first visit, it follows the browser language: Chinese browsers see Chinese by default, and other browsers see English. Users can switch languages from the navbar, and the preference is saved locally.

本应用支持英文和简体中文。首次访问时会跟随浏览器语言：中文浏览器默认显示中文，其他语言默认显示英文。用户可以在导航栏切换语言，选择会保存在本地。

## Curriculum Depth

The course is structured around Acevedo's three-part framework:

- **Elements of Theory** — EV, equity, Nash equilibrium, GTO vs exploitative play, MDF, combinatorics
- **Preflop Theory & Practice** — opening ranges by position, 3-bet pots, push/fold, stack depth, ICM, bankroll
- **Postflop Theory & Practice** — equity buckets, bet sizing, board textures, c-betting, turn/river play, hand review, solver study
- **Mathematical Foundations** — extensive form games, mixed strategy proofs, minimax theorem, full derivations of MDF and bluff-to-value ratio, Nash existence via Kakutani's fixed point, and CFR convergence proof

## Running Locally

For frontend-only curriculum development:

```bash
npm install
npm run dev
```

Opens at `http://localhost:5173` and uses anonymous browser localStorage progress.

For the self-hosted MVP with accounts, invites, sessions, and SQLite progress:

```bash
cp .env.example .env
# Edit .env and set SESSION_SECRET to a long random value.
npm install
npm run app:start
```

`npm run app:start` builds the frontend into `dist/` and starts the local backend at `http://127.0.0.1:$PORT` using `DATABASE_PATH` from `.env`.

Create one-time invite codes for learners:

```bash
npm run invite:create -- --count 10
```

Only the command output shows plaintext invite codes. Share each code with one learner; used or expired codes cannot register again.

Back up the local SQLite database regularly:

```bash
npm run db:backup
```

The backup command copies `DATABASE_PATH` to `backups/YYYY-MM-DD-HH-mm.sqlite`, creates `backups/` when needed, and refuses to overwrite an existing backup. The owner is responsible for keeping the hosting computer awake while learners need access and for backing up `data/mpt-academy.sqlite` or the configured `DATABASE_PATH`.

Do not commit `.env`, SQLite database files under `data/`, or generated backups.

## Public Access with Cloudflare Tunnel

Cloudflare Tunnel lets learners reach the app over HTTPS without router port forwarding or exposing the home IP directly. The owner's computer must stay awake, online, and running both the app server and tunnel process.

Quick temporary tunnel:

```bash
# Terminal 1: start the app from the project directory.
npm run app:start

# Terminal 2: replace 3000 with PORT from .env.
cloudflared tunnel --url http://127.0.0.1:3000
```

Open the HTTPS URL printed by `cloudflared` from another device or network and register/login through the web UI.

Stable named tunnel:

```bash
cloudflared tunnel login
cloudflared tunnel create mpt-academy
cloudflared tunnel route dns mpt-academy <your-hostname>
cloudflared tunnel run mpt-academy
```

Use a Cloudflare Tunnel config that routes `<your-hostname>` to the local app, for example:

```yaml
tunnel: mpt-academy
credentials-file: /Users/<you>/.cloudflared/<tunnel-id>.json
ingress:
  - hostname: <your-hostname>
    service: http://127.0.0.1:3000
  - service: http_status:404
```

For a stable tunnel, set `PUBLIC_BASE_URL=https://<your-hostname>` and `PORT=3000` in `.env` before starting the app.

End-to-end checklist before sharing with learners:

1. `npm run app:start` serves the app locally.
2. The Cloudflare HTTPS URL loads the same app.
3. `npm run invite:create -- --count 1` creates an invite code.
4. A learner can register with that invite, log out, and log back in.
5. Completing a lesson and quiz updates progress.
6. Refreshing the browser keeps the same progress.
7. Opening the same account from another browser shows server progress.
8. Stopping and restarting the app keeps SQLite progress.
9. `npm run db:backup` creates a timestamped backup.

## Built With AI

- **Research & curriculum design** — GPT-5.5 with Extended Thinking synthesized Michael Acevedo's *Modern Poker Theory* into the 33-section treatise that drives all lesson content
- **Implementation** — Claude (Sonnet 4.6) built the full React application from the treatise

## The Core Premise

> *Poker is a repeated decision problem under hidden information. GTO gives you the equilibrium baseline. Exploitative poker makes money when opponents deviate from that baseline.*

The goal is not to memorize charts. The goal is to become a **solver-literate, range-based, exploit-capable** decision maker.
