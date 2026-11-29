# MVP Spec — Verifiable AI / ZKML (one decision)

_Open-source proving libs + commercial service. Hard tech — scope tiny._

## Goal
Produce a cheap, independently-verifiable proof that ONE AI decision followed its policy, without
revealing the model or the inputs.

## In scope (MVP)
- Pick one tiny, high-stakes decision (e.g., "payment amount ≤ policy limit AND recipient allow-listed").
- Generate a proof of that computation using an existing ZK/ZKML framework.
- A verifier CLI/contract anyone can run to accept/reject the proof.

## Out of scope (later)
Proving a full neural net, general circuits, a hosted prover, performance tuning.

## Architecture
Encode the small decision as a circuit in an existing stack (e.g., ezkl / risc0 / circom); prover
produces a proof, verifier checks it. Keep the circuit minimal so proof-gen is tractable.

## Tech
An existing proving framework + TypeScript/Rust glue; an EVM verifier if on-chain.

## Success test
A valid decision yields a proof the verifier accepts; a tampered decision's proof is rejected; the
inputs/model are not revealed.

## First validation
Confirm a buyer needs *cryptographic* proof (not a signed log) for a dispute-costly decision (README
Validate block) before building circuits.
