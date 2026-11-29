# 04 — Design Brief Doc

## 1. Direction
CLI demo only. Output walks through the public attestation (JSON), the public verify result, and the
auditor reveal — under a prominent "⚠️ DEMO — NOT zero-knowledge" banner.

## 2. Tokens — where they live
N/A (no visual design system).

## 3. Components
Attestation JSON block; verify-result line; reveal-and-check JSON block.

## 4. Layout
Plain terminal text / JSON.

## 5. Accessibility (measured)
Plain text; the ⚠️ banner is accompanied by words, not icon-only.

## 6. Copy voice
Scrupulously honest about the trust gap vs real ZK; a comparison table in the README.

## 7. Known debt and where it should go
Not zero-knowledge (verifier trusts prover until reveal). Real ZK (ezkl/risc0/circom) is the fast-follow
— but only after validating that a signed log/attestation is insufficient for a real buyer.

## 8. Links
`03-app-flow.md`, `01-product-requirement.md`
