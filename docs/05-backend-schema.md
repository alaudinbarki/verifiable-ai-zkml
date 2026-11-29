# 05 — Backend Schema Doc

## 1. Data store
None. Stateless; everything is in-memory per invocation.

## 2. Entities
`DecisionInputs` {amount, recipient}; `Policy` {limit, allowlist[]}; `Attestation` {statement,
policyHash, inputCommitment, complied, sig}; `ProverKeys` {publicKeyPem, privateKeyPem}.

## 3. Relationships
`proveDecision(keys, policy, inputs, nonce) → Attestation`; `verifyAttestation(pub, att)`;
`revealAndCheck(att, policy, inputs, nonce)`.

## 4. Tenancy, roles and authorization
Roles: prover (signs), verifier (public check), auditor (reveal). No persistence/tenancy.

## 5. Indexes and constraints
N/A.

## 6. Retention and erasure
Nothing persisted. The commitment hides inputs; raw inputs exist only with the prover until revealed.

## 7. Secrets at rest
The prover's private key is held by the caller (not stored by the demo). Inputs are committed (hashed), not published.

## 8. API contracts
`commit = sha256(canonical({inputs, nonce}))`; signature over `canonical({statement, policyHash, inputCommitment, complied})`.

## 9. Hazards
NOT zero-knowledge: the verifier must trust the prover until a reveal. A real system needs ZK for trustless soundness.

## 10. Links
`02-technical-requirement.md`
