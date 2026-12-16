# Claude Skill Collection

A personal collection of Claude skills (`SKILL.md`). The repository is itself a
**Claude Code plugin marketplace**, so the same skills can be loaded with one
command on any machine or in any cloud session.

> Repository convention: everything stored here (skills, docs, scripts, handoff
> notes, commit messages, PR descriptions) is written in **English** — it is
> cheaper in tokens and followed more reliably. Conversations with Claude can
> stay in any language.

## Contents

| Name | Kind | What it does | How it is installed |
|---|---|---|---|
| `task-observer` | Skill (`skills/`) | Watches work sessions and proposes new skills / skill improvements from repeated patterns ([upstream](https://github.com/rebelytics/one-skill-to-rule-them-all), CC BY 4.0) | Part of the `skill-collection` plugin |
| `task` | Shortcut (`skills/`) | `/task` turns on task-observer; `/task <request>` also runs the request. User-invoked only, so no idle token cost | Part of the plugin (named `/skill-collection:task` when installed as a plugin) |
| `new` | Shortcut (`skills/`) | `/new` saves a short handoff note to `HANDOFF.md`, pushes it, and prints a one-line starter for a new session. User-invoked only | Part of the plugin |
| `spec` | Shortcut (`skills/`) | Keeps your profile (career, skills, preferences) in `~/.claude/profile.md`, loaded only on demand: `/spec save <spec>`, then `/spec <request>` (e.g. a job search). Strips IDs and contact details, never commits it. User-invoked only | Part of the plugin |
| `skill-intake` | Skill (`skills/`) | Procedure for adding or pruning skills from GitHub links (verify upstream → measure cost → clean-install test → PR) | Part of the plugin |
| `design-taste-frontend` | Skill (`skills/`) | Anti-template frontend taste for landing pages, portfolios and redesigns; applies automatically when building UI ([upstream](https://github.com/Leonxlnx/taste-skill), MIT) | Part of the plugin |
| `web-design-guidelines` | Skill (`skills/`) | Audits UI code against Vercel's Web Interface Guidelines (accessibility, forms, layout); triggers on "review my UI" ([upstream](https://github.com/vercel-labs/agent-skills), MIT) | Part of the plugin |
| `6-1-sol-orch` | Skill (`skills/`) | Root agent delegates bounded work to explorer / researcher / worker subagents and adds an independent review only when risk justifies it; run with `/6-1-sol-orch <task>`. User-invoked only ([upstream](https://github.com/Kimhyuntae9665/codex-skill-6-1-sol-orch), Apache-2.0, adapted from Codex) | Part of the plugin |
| `claude-code-setup` | Official plugin | Scans a project and recommends hooks, skills, MCP servers (Anthropic) | Installed by default |
| `theme-factory` | Skill (`skills/`) | 10 ready-made color/font themes to apply to slides, docs, reports and landing pages ([upstream](https://github.com/anthropics/skills), Apache-2.0) | Part of the plugin |
| `canvas-design` | Skill (`skills/`) | Creates posters and static visual designs as .png/.pdf from a written design philosophy; bundles fonts (~5.6MB) ([upstream](https://github.com/anthropics/skills), Apache-2.0) | Part of the plugin |
| `pixelfx` | Skill (`skills/`) | Makes and exports pixel art effects and sprite animations for games (244 ready-made effects). Needs Node 18+ and clones the pixelfx repo at run time; the patch.gg publishing step is removed ([upstream](https://github.com/patch-gg/pixelfx), MIT) | Part of the plugin |
| `emil-design-eng`, `animate`, `break-ui`, `mobile-native` | Skills (`skills/`) | Emil Kowalski's UI craft: polish and interaction details, building animations that pass a strict review, stress-testing UI with worst-case data, and making web apps feel native on phones. 4 of the upstream's 21 skills; the rest (Swift, Expo, Sonner, ...) were left out to save tokens ([upstream](https://github.com/emilkowalski/skills), MIT) | Part of the plugin |
| `webapp-testing` | Skill (`skills/`) | Tests local web apps with Playwright: screenshots, console logs, UI checks; handy for browser games ([upstream](https://github.com/anthropics/skills), Apache-2.0) | Part of the plugin |
| `higgsfield-rules` | Skill (`skills/`) | Standing rules for Higgsfield generations: rewrite the prompt in full detail and quote the credit cost before spending credits; asks first above 20% of the balance | Part of the plugin |
| `astryx` | External plugin | Meta's Astryx design system: tells the agent to build UI from templates through the `astryx` CLI; the skill is only a pointer, so the CLI (`@astryxdesign/cli`) must be installed in the project ([meta/astryx](https://github.com/meta/astryx), MIT) | Registered in the marketplace: `claude plugin install astryx@claude-skill-collection` |
| `chrome-devtools-mcp` | External plugin (MCP) | Lets the agent drive a real Chrome: open pages, screenshot, read the console, audit accessibility and performance; ships 8 skills ([ChromeDevTools/chrome-devtools-mcp](https://github.com/ChromeDevTools/chrome-devtools-mcp), Apache-2.0) | Registered in the marketplace: `claude plugin install chrome-devtools-mcp@claude-skill-collection` |
| `impeccable` | External plugin | Design vocabulary and 24 commands (`/impeccable polish`, `audit`, `critique`) for frontend work. Adds session/edit/stop hooks that run its own binary, which it may download from GitHub Releases ([pbakaus/impeccable](https://github.com/pbakaus/impeccable), Apache-2.0) | Optional (`--with-impeccable`) |
| `hallmark` | External plugin | Design skill for new pages that avoid generic AI-looking output. Image generation is opt-in and sends prompts to Together AI only if `TOGETHER_API_KEY` is set ([Nutlope/hallmark](https://github.com/Nutlope/hallmark), MIT) | Optional (`--with-hallmark`) |
| `plannotator` | External plugin | Browser UI to annotate plans and documents and send feedback to the agent. Hooks into plan mode and needs the `plannotator` binary, installed by a `curl \| bash` script ([backnotprop/plannotator](https://github.com/backnotprop/plannotator), MIT/Apache-2.0) | Registered in the marketplace: `claude plugin install plannotator@claude-skill-collection` |
| `stitch-design`, `stitch-utilities` | External plugins | Google Stitch skills (generate screens, code-to-design, DESIGN.md, prompt enhancement). They only work with the Stitch MCP server and a Stitch API key kept in the environment, never in this repo ([google-labs-code/stitch-skills](https://github.com/google-labs-code/stitch-skills), Apache-2.0; not an officially supported Google product) | Optional (`--with-stitch`) |
| `session-memory` | External plugin | Memory that persists across sessions; the marketplace entry is named `session-memory` because plugin names starting with `claude-` are reserved ([thedotmack/claude-mem](https://github.com/thedotmack/claude-mem)) | Optional (`--with-claude-mem`) |
| Headroom | External tool (MCP) | Context compression ([headroomlabs-ai/headroom](https://github.com/headroomlabs-ai/headroom)) | Optional (`--with-headroom`) |
| Playwright MCP | External tool (MCP) | Lets Claude open a browser, screenshot its own UI and fix what looks off ([microsoft/playwright-mcp](https://github.com/microsoft/playwright-mcp)) | Optional (`--with-playwright`) |
| awesome-design-md | Reference files | 70+ `DESIGN.md` design systems of well-known sites to drop into a project ([VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md)) | Not installed → [docs/external-tools.md](docs/external-tools.md) |
| 21st.dev Magic MCP | External tool (MCP) | Pulls ready-made UI components into a project; needs an account and API key | Not installed → [docs/external-tools.md](docs/external-tools.md) |
| OmniRoute | External tool | Routes requests to free third-party models | Not installed → [docs/external-tools.md](docs/external-tools.md) |

## Layout

```
.claude-plugin/marketplace.json   registers this repo as a marketplace
.claude-plugin/plugin.json        bundles all of skills/ as the "skill-collection" plugin
.claude/skills -> ../skills       sessions opened on this repo load the skills directly (symlink)
.claude/settings.json             suggests the claude-code-setup plugin
skills/<name>/SKILL.md            the skills (add new ones as folders here)
hooks/                            long-conversation reminder hook (/new)
scripts/check-skills.sh           skill count cap and format checks
install.sh / install.ps1          one-shot installers
```

## Usage

### 1. Inside Claude Code (simplest, any machine)

```
/plugin marketplace add nick50511fxcs-ui/claude-skill-collection
/plugin install skill-collection@claude-skill-collection
```

### 2. From a terminal (new machine)

macOS / Linux:
```bash
git clone https://github.com/nick50511fxcs-ui/claude-skill-collection.git
cd claude-skill-collection && bash install.sh              # optional: --with-claude-mem --with-impeccable --with-hallmark --with-stitch --with-headroom --with-playwright
```

Windows PowerShell:
```powershell
git clone https://github.com/nick50511fxcs-ui/claude-skill-collection.git
cd claude-skill-collection; .\install.ps1                   # optional: -WithClaudeMem -WithHeadroom -WithPlaywright
```

Without the `claude` CLI, or to install files instead of a plugin, use `--copy` / `-Copy`:
the skill folders are copied to `~/.claude/skills/`.

### 3. Cloud sessions (claude.ai/code, web and mobile)

- **Sessions opened on this repo** see the skills immediately through the `.claude/skills` symlink.
- **Sessions on any other repo**: put this in the environment's **Setup script**
  (environment menu in the session title bar → Edit). Every new session in that
  environment then gets the skills, the `/new` reminder hook and Headroom.
  ```bash
  git clone --depth 1 https://github.com/nick50511fxcs-ui/claude-skill-collection.git /tmp/skills \
    && bash /tmp/skills/install.sh --copy --with-headroom || true
  ```
  - `|| true` keeps a failed install from blocking the session start.
  - The setup script runs without GitHub credentials, so this repository must stay
    **public**. Making it private fails with `could not read Username` (exit 128).

### 4. claude.ai chat app (web / desktop)

Upload a skill folder as a ZIP under Settings → Capabilities → Skills.
```bash
cd skills && zip -r task-observer.zip task-observer
```

## Coming from Codex

| Codex | Claude Code |
|---|---|
| Write your spec into `AGENTS.md` so every session knows it | `/spec save <your spec>` writes it to `~/.claude/profile.md`, which is read only when you type `/spec <request>` (no per-session token cost). In cloud sessions, paste the snippet `/spec` prints into the environment's Setup script so the file survives |
| Type `$` to list installed skills, pick one, Enter (shown in blue) | Type `/` to list skills, pick one, Enter. Skills also load on their own when their description matches the request |
| `$6-1-sol-orch <task>` | `/6-1-sol-orch <task>` |
| Model GPT-6 Sol, reasoning high | `/model` → Opus; set reasoning effort to high for long, multi-step work |

## Long-conversation reminder (`/new`)

Every reply re-reads the whole conversation, so long sessions cost more per reply.
`hooks/new-reminder.sh` measures the conversation size on each message; **past
100k tokens** it has Claude ask once whether to run `/new` (and again every
further 100k). The hook runs outside the model, so it costs no tokens otherwise.

- Installed automatically with the plugin, and by `install.sh --copy` (disable with `--no-new-reminder`)
- Threshold: environment variable `NEW_REMINDER_TOKENS` (default 100000)
- Flow: reminder → type `/new` → paste the printed line into a new session

## Skill cap: 50

Every skill's name and description are read in every session, so more skills
mean more tokens and less accurate skill selection. `scripts/check-skills.sh`
fails above 50 skills, and the `check-skills` GitHub Action runs it on every PR.
Change the cap with the `MAX_SKILLS` environment variable.

## Adding a skill

Give Claude a link and say "add this skill to the collection"; the `skill-intake`
skill follows this procedure:

1. Add `skills/<name>/SKILL.md` (plus `references/`, `scripts/` if needed).
2. Run `bash scripts/check-skills.sh`, then commit and push.
3. On other machines, re-run `bash install.sh`, or run these in Claude Code and restart:
   ```
   /plugin marketplace update claude-skill-collection
   /plugin update skill-collection@claude-skill-collection
   ```
   Do not put a `version` in `plugin.json`: a pinned version keeps new skills from
   reaching installed copies until the version is bumped.

For skills taken from other repositories, keep an `UPSTREAM.txt` (source URL,
commit, license) in the skill folder so updates are easy later.
