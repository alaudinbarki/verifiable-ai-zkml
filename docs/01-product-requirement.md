# 01 — Product Requirement Doc (PRD)

## 1. What this is
`verifiable-decision-demo` proves that ONE AI decision ("payment ≤ limit AND recipient allow-listed")
complied with its policy **without revealing the inputs or model**, lets a verifier check it, and lets
an auditor later reveal the inputs to re-check. It is explicitly the **signed-attestation baseline** to
measure real ZKML against — NOT zero-knowledge. For teams deciding whether they actually need ZK.

## 2. Who it is for (personas)
| Persona | Their job | What they need | Must never have to do |
|---|---|---|---|
| Builder evaluating ZKML | decide if ZK is worth it | a working non-ZK baseline to compare | overpay for ZK they don't need |
| Auditor/counterparty | trust an AI decision | a verifiable attestation + reveal path | re-run the private computation themselves |

## 3. Problems it solves
- "Prove our agent's decision followed policy, without exposing the model/inputs" → signed attestation
  over a commitment.
- "Do we even need zero-knowledge?" → this baseline makes the trust gap explicit so you can decide.

## 4. Goals and metrics
| Goal | Metric | Measured where | Value (2026-11-29) |
|---|---|---|---|
| Correct attest/verify/reveal | unit tests | `npm test` | 5/5 |
| No input leakage | attestation excludes raw inputs | test asserts | confirmed |

## 5. In scope / out of scope
| In scope | Out of scope (and why) |
|---|---|
| policy predicate, signed attestation, public verify, auditor reveal-and-check | real zero-knowledge proofs (ezkl/risc0/circom) — the thing this baseline tests the need for |
| one tiny decision | general circuits, hosted prover, on-chain verifier — only if validated |

## 6. Constraints and non-negotiables
- Honest: this is NOT zero-knowledge — the verifier must TRUST the prover until inputs are revealed. Stated loudly.
- The attestation must not contain raw inputs or the model.
- Build real ZK only after proving a signed log/attestation is insufficient for a real buyer.

## 7. Success and stop conditions
- Done when: a compliant decision attests + verifies without leaking inputs; reveal catches altered inputs.
- Stop and ask before: presenting this as zero-knowledge or as trustless proof (it is neither).

## 8. Links
`02-technical-requirement.md`, `03-app-flow.md`, `06-implementation-plan.md`
