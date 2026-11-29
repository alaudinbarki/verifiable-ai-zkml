# 02 — Technical Requirement Doc (TRD)

## 1. Stack (measured 2026-11-29)
TypeScript, Node ≥18 (ESM). Zero runtime deps. Dev: `typescript` ^5.6, `tsx` ^4.19, `@types/node`.
Tests via `node:test` (tsx). Build via `tsc`. Ed25519 signing + sha256 via built-in `node:crypto`.

## 2. Architecture
The prover evaluates the policy predicate on private inputs, commits to the inputs
(`sha256(canonical(inputs)+nonce)`), and signs `{policyHash, inputCommitment, complied}`. A public
verifier checks the signature + the claimed result (sees no inputs). An auditor `revealAndCheck`
re-derives the commitment and re-runs the predicate on the revealed inputs.

## 3. Components and responsibilities
- `src/decision.ts` — `evaluatePolicy`; Ed25519 `generateProverKeys`; `commit`; `proveDecision`;
  `verifyAttestation` (public, trust-the-prover); `revealAndCheck` (auditor).
- `src/cli.ts` — demo: attestation → public verify → auditor reveal.

## 4. Interfaces
CLI: `vdecision` (runs the demo). Library: `evaluatePolicy`, `generateProverKeys`, `proveDecision`,
`verifyAttestation`, `revealAndCheck`, `commit`.

## 5. Non-functional requirements
Attestation leaks no inputs; wrong signer / tampered attestation rejected; reveal catches mismatched inputs.

## 6. Integrations and external dependencies
None.

## 7. Configuration and kill switches
None (demo). Policy = `{limit, allowlist}` passed in code.

## 8. Environments, build and run
`npm install`; `npm test`; `npm run build` → `dist/`; `bin: vdecision → dist/cli.js`.

## 9. Links
`01-product-requirement.md`, `03-app-flow.md`, `05-backend-schema.md`
