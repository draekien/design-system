---
name: deliver
description: "Delivers one issue or task from understanding to a merged, cleaned-up PR, pausing for approval before implementation (or, with --auto, only for decisions reserved for the user) and hardening and critiquing every UI change."
argument-hint: "[--auto] [issue-number-or-task]"
disable-model-invocation: true
---

# Deliver

Take one issue or task through Understand, Design, Implement, Harden, Critique, Performance, Simplify, Review, Prove, Babysit and Clean up, in that order. Each phase ends on its completion criterion; do not start the next phase until it holds.

Ask the user only at these points:

- in Understand, before closing an issue that needs no change;
- in Design, for the approval, for the decisions `AGENTS.md` reserves for the user, and to install a missing plugin;
- in Triage, for a finding that needs one of those reserved decisions.

Everything else runs without asking. `AGENTS.md` and `.claude/rules/` govern every phase. This skill orders the work and does not restate those rules.

**Auto mode** runs when the arguments include `--auto`. It removes the wait for the Design approval when the decision summary has no row that `AGENTS.md` reserves for the user. Show the decision summary, state that auto mode is proceeding, and start Implement. Every other ask point above still stops and waits, and so does the Design approval when any reserved decision is open. Passing `--auto` is the user's go-ahead in place of the approval `AGENTS.md` requires after a plan.

The **verification commands** are `pnpm check`, `pnpm typecheck` and `pnpm test`, run from the repository root. Write every scratch file to `.shots/`: screenshots, capture scripts and backup copies. `.gitignore` lists the folder, and Biome skips ignored files.

## Understand

Fetch the issue with its comments: `gh issue view <number> --json title,body,labels,comments`. Then read the code it names, and every file it would touch.

Branch from the latest main, whatever branch the worktree is on: `git fetch origin && git switch -c <type>/<slug> origin/main`. `<type>` is the conventional-commit type the change will carry.

Check whether the issue still needs work. Search the history and the code for an earlier change that already resolves it. When nothing is left to change, show the user the commit or file that resolves it. With their agreement, comment that evidence on the issue, close it as completed, and stop.

Before editing anything, start `pnpm dev` and take the **before captures** of every surface the change could affect: screenshots, plus the DOM state of the interactions it touches. Prove compares against them. Take the **before traces** that Performance describes in the same pass.

Load what the change needs:

- the context files `AGENTS.md` names for the surface;
- any local Intent skill that matches (`pnpm exec intent list`);
- the official documentation for every library the change depends on, at the version this repository pins.

Done when you can write the defect or goal as a worked example (input, current result, expected result), every file you expect to change has been opened, and the before captures are in `.shots/`.

## Design

Every change `AGENTS.md` sends through `/impeccable shape` runs it on the issue.

`/impeccable shape` comes from the `impeccable` plugin. If it is missing, ask the user to install it (`/plugin marketplace add pbakaus/impeccable`, then `/plugin install impeccable@impeccable`), and wait. Do not write the brief in its place. For a change that skips shape, write the same brief directly.

The brief shows the change instead of describing it: a before-and-after table, the code shape, and how success will be checked. When a choice changes what the user sees, render each option before asking.

When the `module-design` skill is installed, run it on the code shape before it goes in the brief, and fold its refinements in. When it is missing, write the code shape directly, and tell the user it can be installed with `/plugin install software-design-skills@draekien-skills` or `npx skills add draekien/skills --skill "module-design"`.

After shape's brief is confirmed, run the `design-scrutiny` repository skill (no install needed) on each component or lockup the change designs. When its size check splits the change, this issue continues with only the smaller designs `design-scrutiny` keeps in the current branch, and each of them ends on its own decision summary and approval.

Recommend one option for each open decision and proceed on it. Ask only the decisions `AGENTS.md` reserves for the user, each with its options and a recommendation. End on the decision summary table `AGENTS.md` specifies.

Done when the user has given approval, or in auto mode when the decision summary is shown and holds no reserved decision. If they ask for changes, revise the table and wait for approval again.

## Implement

Write the test that proves the change first. Then show that it catches the defect by running it against the old code:

```sh
cp <source> .shots/<name>.new
git show $(git merge-base HEAD origin/main):<source> > <source>   # old code: the new test file must fail
cp .shots/<name>.new <source>                                    # new code: the new test file must pass
```

A new file has no old version to swap in. In that case, show the test failing against the missing behaviour before you add it. A change with no visible effect, such as a performance change or a refactor, asserts on what it measures, such as a render count.

Run the verification commands. A command that also fails on `origin/main` is not this change's to fix; record it under Checks in the PR.

Done when:

- the verification commands pass;
- the new test fails on the old code;
- every changed registry item has its changelog entry.

## Harden

Run this phase for every change that alters what a surface renders. Skip it for a change with no visible effect, and state the skip in the PR's Checks.

Run `/impeccable harden` on each changed surface. Do not run `/impeccable polish` when harden hands off to it; Critique comes next.

Besides harden's own inputs, try each of these in the browser with the `playwright-cli` repository skill:

- a label, an addon and a list longer than their space;
- a child passed in each form the type accepts, such as one string and an array of strings;
- a 320px window, and a coarse pointer;
- dark theme and reduced motion;
- keyboard then pointer on the same control, and closing what opened then opening it again.

Record each result and screenshot each finding. Mark an input the surface cannot receive as not applicable, with the reason. Remove temporary harness code before Critique.

Triage the findings; each fix gets a test that fails without it.

Done when every input, harden's and these, has a result or a not-applicable reason, every finding is fixed or skipped with a reason, and the verification commands pass.

## Critique

Run this phase for every change that alters what a surface renders: a component, lockup, experiment or docs page. Skip it for a change with no visible effect.

Run `/impeccable critique` on each changed surface: a component's specimen, a lockup's `/playground/lockups/<name>` page, an experiment's page, or the docs page itself. It comes from the same `impeccable` plugin as shape. Include every row of the Laws of UX tests in `docs/contexts/design-rules.md`.

Fix every finding the critique reports; cost is never a reason to skip one. A finding that needs a decision `AGENTS.md` reserves for the user goes through Triage. The critique ends by asking what to improve next. Close it with `Questions skipped: every reported finding is fixed`, because `AGENTS.md` already answers that question. Run the critique again on each surface the fixes touched, and repeat until it reports no finding.

For a registry component, set `meta.critiqued` as `docs/contexts/component-lifecycle.md` describes.

Done when the last critique of every changed surface reports no finding, every changed component has `meta.critiqued` updated, and the verification commands pass.

## Performance

Run this phase for every change that alters what a surface renders, animates or runs in the browser. Skip it for a change to docs text, tests or tooling only, and state the skip in the PR's Checks.

Trace each interaction and animation the change touches, before and after, with `trace.js` beside this skill: copy it to `.shots/`, set `url`, `windowMs`, `prepare` (steps before the trace starts) and `act` (the interaction to trace), and run it with `playwright-cli run-code --filename=<copy>`. Take the before traces in Understand, on the old code.

Each of these is a finding:

- an animation or transition that runs `Layout` or `Paint` on each frame; animate only `transform`, `translate`, `rotate`, `scale` and `opacity`;
- an infinite animation that runs any `Paint` while it plays;
- a `Paint`, `Layout` or `UpdateLayoutTree` count higher after the change than before for the same `act` and `windowMs`;
- a component that renders again when none of its props, state or context changed, or a child subtree that mounts again when the parent's state changes;
- work added to every render that could run once: a measurement, a parse, a new object passed to a memoised child.

Fix each finding with a test that fails without the fix: assert on what it measures, such as the properties a keyframe animates or a render count. A finding that cannot be fixed without changing what the user sees goes through Triage.

Done when every traced interaction shows no finding, the before and after counts are in the PR's Checks, and the verification commands pass.

## Triage

Harden, Performance, Simplify and Review each end in a triage of their findings. Every finding is either fixed, or skipped with a stated reason. Skip a finding when it:

- needs a decision `AGENTS.md` reserves for the user, such as a published API change: offer it to the user as a follow-up, and apply it only after they agree;
- contradicts a repository rule or the approved design;
- costs more than it saves. State both costs; a correctness finding is never skipped on cost.

A fixed correctness finding gets a test that fails without the fix. A skipped correctness finding is a trade-off. It goes in the PR body under Known trade-offs, with its cause.

## Simplify

Run the built-in `/simplify` command on the uncommitted diff, then triage its findings.

Done when every finding is fixed or skipped with a reason, and the verification commands pass.

## Review

Run the built-in `/code-review` command on the result, then triage its findings.

Done when every finding is fixed with a test, skipped with a reason, or recorded as a trade-off, and the verification commands pass.

## Prove

Take the **after captures** of the same surfaces, the same way as the before captures, using the `playwright-cli` repository skill (no install needed). For a lockup, the surfaces are its `/playground/lockups/<name>` page and the `/canvas/lockups/<name>` route that page loads in an iframe.

A change meant to look the same proves it with before and after captures that are byte-identical.

Commit with a conventional-commit message, push the branch, and open the PR. Its title is the same conventional-commit line. The body uses this template; leave out the `Closes` line for a task with no issue, the `Screenshots` section for a change that alters nothing a surface renders, and the trade-offs section when there are none:

```markdown
Closes #<number>.

## Result
<before/after table or example>

## Screenshots
![<surface and state>](./.shots/<capture>.png)

## Change
<one bullet per mechanism, naming the file and any docs it follows>

## Known trade-offs
<each kept trade-off and its cause>

## Checks
<each verification command with its counts; what harden found, and the inputs that were not applicable or untested; what the captures compared; each trace's Paint, Layout and UpdateLayoutTree counts before and after>
```

Write the body to `.shots/body.md`. Attach one after capture for each surface and state whose rendering changed, referenced in the body by the same repository-root path passed to `--attach`, and run `gh` from the repository root:

```sh
gh pr create --title "<title>" --body-file .shots/body.md --attach './.shots/<capture>.png#<surface and state>'
```

Read `.claude/skills/playwright-cli/references/pr-attachments.md` before using `--attach`. Recapture a surface only if its rendering source changed after its capture was taken.

Done when the PR is open, `gh pr view <number> --json body` shows a `https://github.com/user-attachments/assets/` URL for every attached capture and no local path, and your reply to the user gives the PR link and shows the after captures for every changed surface.

## Babysit

Handle each event on the open PR as it arrives:

- **CI fails**: read the job log, fix the cause on the branch, run the verification commands, and push.
- **A review comment arrives**: fix it and reply with the commit, or reply with the reason for not changing it.
- **The user asks for more work on this PR**: run Implement through Prove again on the same branch. Then update the PR title and body to cover all of the work.

After a push that changes what a surface renders, retake only that surface's captures. Save the current body with `gh pr view <number> --json body --jq .body > .shots/body.md`, replace the outdated image URLs with the new paths, and run `gh pr edit <number> --body-file .shots/body.md` with one `--attach` for each new capture.

Never merge; merging is the user's call.

Done when CI passes, every review comment has a reply, and the user reports the merge.

## Clean up

Run once the user reports the merge:

- `gh pr view <number> --json state,mergeCommit` shows `MERGED`.
- For work that started from an issue, `gh issue view <number> --json state` shows `CLOSED`. If it is not closed, close it with a comment naming the PR.
- Every dev server and background task you started is stopped.
- `.shots/` and any logs you wrote are deleted.
- `git fetch --prune origin` has run, and the remote branch is gone.
- `git status --short` prints nothing.

Done when you have reported each item with its result, the merge commit, and anything you left in place, with the reason.

## Gotchas

- **Deleting the remote branch errors after a merge.** GitHub deletes the branch on merge, so `git push --delete` fails. Run `git fetch --prune` and confirm the branch is gone instead.
- **A harness-managed worktree keeps its local branch.** Leave the local branch and the worktree for the harness to remove. Delete them yourself only when you created them.
- **Scripted edits can write CRLF.** A file written by a script can come out with CRLF line endings, or unformatted. Run `pnpm exec biome check --write <files>` after every scripted edit.
- **A test that passes on the old code proves nothing.** Run the old-code swap in Implement every time, even when the test looks obviously right.
