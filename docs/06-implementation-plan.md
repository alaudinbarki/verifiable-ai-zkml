# 06 — Implementation Plan

## 1. Phases
Built 2026-11-29 via TDD: policy predicate + attest/verify/reveal → cli → package/docs. Complete.

## 2. Remaining tasks
IF demand is validated: encode the decision as a real ZK circuit (ezkl/risc0/circom); a verifier contract; a hosted prover.

## 3. Dependencies and sequencing
Real ZK work is gated on finding a buyer who needs cryptographic/trustless proof (not just a signed log) — validate first.

## 4. Rollout and cutover
Published 2026-11-29 as a public MIT repo (github.com/alaudinbarki/verifiable-ai-zkml) with a loud "not ZK, baseline" framing.

## 5. Rollback
CLI/library; revert via npm/git.

## 6. Risks and mitigation
A signed log is enough for most buyers → that's the whole point to test before building ZK. Market may be a year+ out → treat as a research bet.

## 7. Definition of done
5/5 tests (no input leak, tamper rejected, reveal catches lies), tsc clean, demo verified, ship-check clean. Met.

## 8. Decision log (declined work)
Declined for MVP: real ZK circuits (premature per the idea's own brief — this baseline exists to prove the need first); any claim of zero-knowledge or trustlessness (it is neither).

## 9. Links
`01-product-requirement.md`, `02-technical-requirement.md`
