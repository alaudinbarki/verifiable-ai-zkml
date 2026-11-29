#!/usr/bin/env node
/**
 * vdecision — DEMO: prove one AI decision complied with policy without revealing
 * inputs, verify it publicly, then auditor-reveal to re-check. NOT zero-knowledge.
 */
import { generateProverKeys, proveDecision, verifyAttestation, revealAndCheck, type Policy, type DecisionInputs } from "./decision.js";

const policy: Policy = { limit: 100, allowlist: ["0xalice", "0xbob"] };
const inputs: DecisionInputs = { amount: 40, recipient: "0xalice" };
const nonce = "demo-nonce";
const prover = generateProverKeys();

const att = proveDecision(prover, policy, inputs, nonce);
process.stdout.write("⚠️  DEMO — signed-attestation baseline, NOT zero-knowledge.\n\n");
process.stdout.write("PUBLIC ATTESTATION (what a verifier/regulator receives — no inputs, no model):\n");
process.stdout.write(JSON.stringify(att, null, 2) + "\n\n");
process.stdout.write("Public verify (trust-the-prover): " + JSON.stringify(verifyAttestation(prover.publicKeyPem, att)) + "\n\n");
process.stdout.write("Auditor reveal-and-check (closes the trust gap after the fact):\n");
process.stdout.write(JSON.stringify(revealAndCheck(att, policy, inputs, nonce), null, 2) + "\n");
