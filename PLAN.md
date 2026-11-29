# verifiable-decision-demo — Implementation Plan

> ⚠️ **NOT zero-knowledge.** This is the signed-attestation + commitment **baseline** you must prove
> insufficient before paying for real ZK (ezkl / risc0 / circom). This idea's brief: "validate a signed
> log isn't already enough first." Spec: [`./MVP-SPEC.md`](./MVP-SPEC.md).

**Goal:** Prove ONE AI decision ("payment ≤ limit AND recipient allow-listed") complied with its policy
without revealing the inputs/model, let a verifier check it, and let an auditor reveal-and-check later.

**Architecture:** `decision.ts` — the policy predicate; prover Ed25519 keys; `commit` (sha256 of inputs
+ nonce); `proveDecision` (sign {policyHash, inputCommitment, complied}); `verifyAttestation` (public,
sees no inputs — trusts the prover); `revealAndCheck` (auditor re-derives commitment + re-runs predicate).

**Tech:** TypeScript, Node ≥18 ESM, `node:crypto`, no runtime deps.

## Tasks (TDD)
1. **decision.ts** — evaluatePolicy; prove/verify (no inputs leaked; wrong signer + tamper rejected);
   revealAndCheck (consistent for true inputs; catches altered inputs).
2. **cli.ts** — demo: attestation → public verify → auditor reveal.
3. Package, README (loud ZK disclaimer), MIT.

## The honest gap (say it loudly)
The verifier must TRUST the prover until inputs are revealed. Real ZKML removes that trust (verify
without reveal). If your buyer is satisfied by this attestation (or a signed log), you do NOT need ZK —
which is exactly what the brief says to validate before building circuits.

## Review focus
Attestation contains no raw inputs; wrong signer/tamper rejected; reveal catches mismatched inputs.
