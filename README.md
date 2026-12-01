# GitHub Actions Learning Lab

Cybersecurity Sprint 1 - Artifact 7 (DevSecOps automation). All 18 examples are implemented as separate workflows in `.github/workflows/`.

## Repository layout

| Path | Purpose |
|---|---|
| `.github/workflows/01-..17-*.yml` | Examples 1-17 (5 is split into 5A/5B) |
| `.github/workflows/security.yml` | Example 18 - complete pipeline (Semgrep + TruffleHog + ZAP + final gate) |
| `app-config.js`, `secret-demo.js` | Examples 6 and 7 |
| `calculator.js`, `calculator.test.js` | Example 9 |
| `security-demo.js` | Example 12/13 (remediated). Vulnerable version: `docs/security-demo.vulnerable.js.txt` |
| `semgrep-rules/no-eval.yml` | Custom Semgrep rule (blocks `eval()`) |
| `zap-rules/baseline.conf` | ZAP gate: rule 10021 = FAIL (tab-separated) |
| `website/index.html` | Target for Example 15 |
| `backend/` | Minimal Express + Helmet + Mongo backend with `GET /api/health` (Examples 16-18) |
| `frontend/` | Placeholder - replace with your real React app |

## Before you push - one-time setup

1. Create repo secret `LAB_PASSWORD` = `ClassroomDemo123` (Settings > Secrets and variables > Actions). Example 7 fails without it - that is intended.
2. `git add . && git commit -m "Complete 18 examples" && git push`

## What to expect

| Ex | Workflow | Expected result | How to see the *other* result |
|---|---|---|---|
| 1-4 | 01-04 | Pass | - |
| 5A/5B | 05a / 05b | Pass (5A shows no repo files, 5B shows them) | - |
| 6 | 06 | Pass, prints config | - |
| 7 | 07 | Pass if secret exists | Delete secret -> fails |
| 8 | 08 | Pass | - |
| 9 | 09 | Pass | Change `a + b` to `a - b` in `calculator.js` -> fails |
| 10 | 10 | Pass on push | Actions > Run workflow > tick `simulate_violation` -> fails |
| 11 | 11 | Pass + `security-report` artifact | - |
| 12 | 12 | Pass (reports only, no gate) | - |
| 13 | 13 | Pass (eval already removed) | Copy `docs/security-demo.vulnerable.js.txt` over `security-demo.js` in a demo branch -> fails |
| 14 | 14 | Pass (no secrets in repo) | - |
| 15 | 15 | Manual only. Default: pass with findings | Run with `enforce_gate` ticked -> fails on missing header |
| 16 | 16 | Pass, health JSON printed | - |
| 17 | 17 | Pass (Helmet on) | Run with `disable_helmet` ticked -> ZAP gate fails |
| 18 | security.yml | All 3 jobs pass -> Final Security Gate runs | Any failing job -> final gate skipped |

## Result log (fill in with your real run results)

| Check | Before | After | Run link |
|---|---|---|---|
| Semgrep eval() | | | |
| ZAP header gate (Helmet off / on) | | | |
| TruffleHog | | | |

## Make the gates enforceable

A red workflow does not block merging by itself. Settings > Rules (or Branches) > add a rule for `main` that requires status checks: `Semgrep SAST`, `TruffleHog Secret Detection`, `OWASP ZAP DAST`, `Final Security Gate`.

## Moving into your real MERN app

Copy `.github/workflows/security.yml`, `semgrep-rules/`, `zap-rules/`, `.gitignore` into your project root. Make sure your backend has `backend/package-lock.json` and a `GET /api/health` route, and uses `helmet()` before routes.

## Notes

- Workflows were YAML-validated and the backend/Helmet behaviour tested locally, but the GitHub-hosted runs (Semgrep, TruffleHog, ZAP, Docker) have not been executed from here - check the Actions tab after pushing.
- `DISABLE_HELMET` in `backend/server.js` exists only for the Example 17 demo; remove it in your real app.
