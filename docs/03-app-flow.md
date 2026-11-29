# 03 — App Flow Doc

## 1. Screen and route map
No GUI. One CLI demo (`vdecision`) and a library API.

## 2. Primary journeys
### Journey 1 — prove + verify
prover evaluates policy on private inputs → `proveDecision` → public `verifyAttestation` (ok if signature
valid AND complied, without seeing inputs).
### Journey 2 — auditor reveal
`revealAndCheck(att, policy, inputs, nonce)` re-derives the commitment and re-runs the predicate;
`consistent: true` only if commitment + policy + recomputed result all match.

## 3. States every view must handle
complied / not-complied; signature valid / invalid; commitment matches / mismatches on reveal.

## 4. Transitions
None (single-shot functions).

## 5. Edge cases that were actually found
A recipient not on the allowlist makes the decision non-compliant (verify returns ok:false — correct).
Reveal with altered inputs → `commitmentMatches:false`, `consistent:false`. Wrong signer → rejected.

## 6. Authorization gates in the flow
The verifier trusts the prover's signature; the auditor's reveal is the accountability gate.

## 7. Links
`02-technical-requirement.md`, `01-product-requirement.md`
