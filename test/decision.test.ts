import { test } from "node:test";
import assert from "node:assert/strict";
import {
  evaluatePolicy,
  generateProverKeys,
  proveDecision,
  verifyAttestation,
  revealAndCheck,
  type Policy,
} from "../src/decision.js";

const policy: Policy = { limit: 100, allowlist: ["0xalice", "0xbob"] };

test("policy predicate: within limit + allow-listed ⇒ complied", () => {
  assert.equal(evaluatePolicy({ amount: 50, recipient: "0xalice" }, policy).complied, true);
  assert.equal(evaluatePolicy({ amount: 150, recipient: "0xalice" }, policy).complied, false);
  assert.equal(evaluatePolicy({ amount: 50, recipient: "0xmallory" }, policy).complied, false);
});

test("a compliant decision attests and verifies WITHOUT revealing inputs", () => {
  const prover = generateProverKeys();
  const att = proveDecision(prover, policy, { amount: 40, recipient: "0xalice" }, "nonce1");
  // compliant, yet the attestation leaks neither recipient nor amount; commitment is opaque hex
  const blob = JSON.stringify(att);
  assert.ok(!blob.includes("0xalice"), "raw recipient leaked");
  assert.match(att.inputCommitment, /^[0-9a-f]{64}$/);
  assert.equal(verifyAttestation(prover.publicKeyPem, att).ok, true);
});

test("verifier rejects a wrong signer and a tampered attestation", () => {
  const prover = generateProverKeys();
  const other = generateProverKeys();
  const att = proveDecision(prover, policy, { amount: 40, recipient: "0xalice" }, "n");
  assert.equal(verifyAttestation(other.publicKeyPem, att).ok, false);
  const tampered = { ...att, complied: true, inputCommitment: "deadbeef" };
  assert.equal(verifyAttestation(prover.publicKeyPem, tampered).ok, false);
});

test("auditor reveal re-derives the commitment and re-checks the predicate", () => {
  const prover = generateProverKeys();
  const inputs = { amount: 40, recipient: "0xalice" };
  const att = proveDecision(prover, policy, inputs, "nonce42");
  const r = revealAndCheck(att, policy, inputs, "nonce42");
  assert.deepEqual(r, { commitmentMatches: true, policyMatches: true, recomputedComplied: true, consistent: true });
});

test("reveal catches inputs that don't match the commitment", () => {
  const prover = generateProverKeys();
  const att = proveDecision(prover, policy, { amount: 40, recipient: "0xalice" }, "nonce42");
  const r = revealAndCheck(att, policy, { amount: 999, recipient: "0xalice" }, "nonce42");
  assert.equal(r.commitmentMatches, false);
  assert.equal(r.consistent, false);
});
