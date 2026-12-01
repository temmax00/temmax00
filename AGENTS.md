# minibox

Config-only OpenCode v2 testbed: no app source, manifest, CI, or test suite yet. Don't guess build/test/lint/typecheck commands — add the real ones here when they exist; run focused verification instead.

## AI team (OpenCode v2)

- Subagents live in `.opencode/agents/`: `frontend` (UI), `reviewer` (review), `tester` (tests). Call with `@frontend` / `@reviewer` / `@tester`, or let the primary agent dispatch by `description`.
- Local agent files **override** `~/.config/opencode/agents/` (stale global copies; global `reviewer`/`tester` still use deprecated V1 keys). Edit the local files — global edits have no effect here.
- Agent permissions are inline frontmatter: `reviewer` denies `edit` + `shell`, `tester` asks on `shell`. Don't widen them without an explicit request.
- Root `opencode.json`: `shell` is `ask` except `git status *` (allowed). `agents.build` sets subagent permissions — `frontend`/`tester` allowed, `reviewer` asks, everything else asks. Superpowers dispatches `general`/`explore`, so those prompt; don't flip `ask`→`deny` without checking that workflow.
- `build` is the built-in default/primary agent — there is no `build.md` on disk; `agents.build` in `opencode.json` configures that built-in agent.
- V2 schema: `permissions` is an ordered `{ action, resource, effect }[]` and the key is `subagent` (not V1 `task`). Legacy `permission:`, `temperature:`, `task:` are ignored — the global `reviewer`'s `temperature: 0.1` does nothing; use a model variant instead.
- Superpowers comes from the global `~/.config/opencode/opencode.json` `plugins` entry, not this repo — look for/configure it there, not here.
