
---

# SAFETY & VERIFICATION (APPLIES BEFORE AND DURING PHASE 1 AND PHASE 2)

## 1. Read-only audit permission

Read-only inspection commands are permitted in Phase 1 and Phase 2:
`git status`, `git log`, `git diff`, `npm audit`, dependency inspection, existing lint commands, static code analysis, read-only repository searches.

**Strict restrictions**
- Do not edit source files.
- Do not install or update dependencies.
- Do not delete or overwrite files.
- Do not commit or change Git branches.
- Do not modify environment variables.
- Do not deploy.
- If a diagnostic command requires changes, ask for permission first.

## 2. Build output safety

- Inspect `.gitignore` before running any build.
- Build output in Git-ignored directories (e.g. `.next/`, `dist/`) is allowed.
- If the output directory is not ignored, ask permission before building.
- Never modify tracked files during Phase 1 or Phase 2.

## 3. Environment files

- `.env.example` may be read (placeholder names only). Confirm it contains no real values.
- Never print, display, copy, or log the contents of any other `.env*` file
  (`.env`, `.env.local`, `.env.production`, etc.). Do not use `cat`, `type`,
  `Get-Content`, or any command that exposes their contents.
- You may check that they exist, their filenames, and variable names only.
- Never include actual values in reports.

## 4. Secret-safe inspection and handling

Read-only Git and search commands can still expose historical secrets.

- Choose commands that cannot print values: `git grep -l`, `git grep -c`,
  `git log --name-only`. Do not run `git log -p`, plain `git grep`, or diffs on suspect files.
- Never print secret values in command output, reports, or audit results.
- For each finding, report only: affected file, commit, secret type, exposure risk.
- Recommend credential rotation where needed and note whether the secret may have reached production.
- Secret scanners with redaction (e.g. `--redact`) are allowed only if already installed. Ask before installing anything.

## 5. Real vs emulated testing

Report separately.

**Real testing:** tests performed in an available browser, actual production build, real browser interactions, actual deployment checks.

**Emulated testing:** device emulation, network throttling, simulated screen sizes, Lighthouse simulations, reduced-motion emulation.

Never claim to have tested a physical iPhone, Android phone, or other device unless one was actually used. List everything that could not be tested.

## 6. Live website and repository access

Before beginning the audit, verify access to: the live website, the repository, source files, assets, and configuration files.

If anything is inaccessible: do not guess, do not invent findings, state exactly what is inaccessible, list what is needed, and wait. Distinguish verified findings from assumptions.

## 7. Professional skill verification

Publish only skills and claims supported by verified information. Review before publishing: Penetration Testing, Network Security, Vulnerability Assessment, Malware Analysis, System Hardening, Threat Intelligence.

Do not describe any skill as expert-level or advanced without evidence. List unverified skills for my confirmation instead of publishing them. The portfolio must be defensible in a professional interview.

## 8. Specification workflow

This file (`SPEC.md`) is the project's source of truth.

Start of task:
"Read SPEC.md completely. Follow every requirement and restriction. Perform ONLY Phase 1 (Audit) and Phase 2 (Design Proposal). Read-only inspection is permitted. Do not edit, install, commit, or deploy anything. After presenting the complete audit and design proposal, STOP and wait for my explicit approval."

## 9. Explicit approval gate

At the end of Phase 2: stop all work. Do not edit files, install dependencies, switch branches, commit, deploy, or begin implementation.

End your response with exactly:

Awaiting approval

Treat anything other than my explicit message "approved" as NOT approved. Silence, suggestions, questions, or general feedback are not permission. Continue to Phase 3 only after receiving "approved".

# END OF SAFETY & VERIFICATION
