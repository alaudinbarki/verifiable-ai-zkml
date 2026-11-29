# verifiable-decision-demo

> ## ⚠️ This is NOT zero-knowledge
> It is the **signed-attestation + commitment baseline** — deliberately built so you can decide whether
> you *actually need* ZKML. Per this idea's brief: **validate that a signed log/attestation isn't already
> enough before paying for real zero-knowledge proofs** (ezkl / risc0 / circom).

## What it does

Proves ONE AI decision — *"payment amount ≤ limit AND recipient allow-listed"* — complied with its
policy, **without revealing the inputs or model**:

1. **Prove** — the prover evaluates the policy on private inputs and signs a statement carrying only a
   `policyHash`, an opaque `inputCommitment = sha256(inputs|nonce)`, and `complied: true`.
2. **Verify (public)** — anyone checks the signature and the claimed result. They see **no inputs, no
   model**. ⚠️ They must **trust the prover** that the committed inputs really satisfy the predicate.
3. **Auditor reveal-and-check** — later, the auditor is given the inputs + nonce, re-derives the
   commitment, and re-runs the predicate — catching any lie. This is *reveal-to-audit*, not ZK.

```bash
npm install && npm run build && node dist/cli.js
```

## The honest gap vs real ZKML

| | this demo | real ZKML |
|---|---|---|
| Verifier sees inputs/model | no | no |
| Verifier must trust the prover | **yes (until reveal)** | **no** |
| Trustless on-chain verification | no | yes |
| Build cost | tiny | high (circuits, provers) |

**So:** if your buyer accepts this attestation (or a plain signed log), you don't need ZK — spend the
effort elsewhere. Only a buyer whose decision is costly to dispute **and** who needs *trustless* proof
(hide inputs/model **and** no trusted prover) justifies real circuits. Validate that before building.

## Develop

```bash
npm test        # node:test — predicate, prove/verify (no leak, tamper rejected), auditor reveal
npm run build
```

## License

MIT © 2026 Alauddin (Createch Agency)
