/**
 * ⚠️ HONEST BASELINE — this is NOT zero-knowledge.
 *
 * It demonstrates a verifiable decision attestation: a prover commits to private
 * inputs and publishes a signed statement that "this decision complied with policy
 * P", without revealing the inputs or model. A public verifier checks the signature
 * and the claimed result; an auditor can later REVEAL the inputs to re-derive the
 * commitment and re-check the predicate.
 *
 * The honest gap vs real ZKML: the verifier must TRUST the prover's claim until the
 * inputs are revealed — a zero-knowledge proof would remove that trust entirely.
 * This repo exists to be the baseline you prove insufficient before paying for ZK
 * (this idea's brief: "validate a signed log isn't already enough first").
 */

import { createHash, generateKeyPairSync, sign as nodeSign, verify as nodeVerify, createPublicKey } from "node:crypto";

const sha256 = (s: string): string => createHash("sha256").update(s).digest("hex");

function sortKeys(v: unknown): unknown {
  if (Array.isArray(v)) return v.map(sortKeys);
  if (v !== null && typeof v === "object") {
    const o: Record<string, unknown> = {};
    for (const k of Object.keys(v as Record<string, unknown>).sort()) o[k] = sortKeys((v as Record<string, unknown>)[k]);
    return o;
  }
  return v;
}
const canon = (v: unknown): string => JSON.stringify(sortKeys(v));

// ---- the one tiny decision: "payment ≤ limit AND recipient allow-listed" ----

export interface DecisionInputs {
  amount: number;
  recipient: string;
}
export interface Policy {
  limit: number;
  allowlist: string[];
}

export function evaluatePolicy(inputs: DecisionInputs, policy: Policy): { complied: boolean; reason: string } {
  if (inputs.amount > policy.limit) return { complied: false, reason: "amount over limit" };
  if (!policy.allowlist.includes(inputs.recipient)) return { complied: false, reason: "recipient not allow-listed" };
  return { complied: true, reason: "within limit and allow-listed" };
}

// ---- prover / verifier ----

export interface ProverKeys {
  publicKeyPem: string;
  privateKeyPem: string;
}
export function generateProverKeys(): ProverKeys {
  const { publicKey, privateKey } = generateKeyPairSync("ed25519");
  return {
    publicKeyPem: publicKey.export({ type: "spki", format: "pem" }) as string,
    privateKeyPem: privateKey.export({ type: "pkcs8", format: "pem" }) as string,
  };
}

export interface Attestation {
  statement: string;
  policyHash: string;
  inputCommitment: string;
  complied: boolean;
  sig: string;
}

export function commit(inputs: DecisionInputs, nonce: string): string {
  return sha256(canon({ inputs, nonce }));
}

/** The prover evaluates the policy on PRIVATE inputs and signs the outcome. */
export function proveDecision(prover: ProverKeys, policy: Policy, inputs: DecisionInputs, nonce: string): Attestation {
  const { complied } = evaluatePolicy(inputs, policy);
  const policyHash = sha256(canon(policy));
  const inputCommitment = commit(inputs, nonce);
  const body = { statement: "AI decision complied with policy", policyHash, inputCommitment, complied };
  const sig = Buffer.from(nodeSign(null, Buffer.from(canon(body)), prover.privateKeyPem)).toString("hex");
  return { ...body, sig };
}

/** Public check: signature valid AND the prover claims compliance. Sees no inputs. */
export function verifyAttestation(proverPublicKeyPem: string, att: Attestation): { ok: boolean; reason: string } {
  const { sig, ...body } = att;
  let sigOk = false;
  try {
    sigOk = nodeVerify(null, Buffer.from(canon(body)), createPublicKey(proverPublicKeyPem), Buffer.from(sig, "hex"));
  } catch {
    sigOk = false;
  }
  if (!sigOk) return { ok: false, reason: "signature invalid" };
  if (!att.complied) return { ok: false, reason: "prover reports non-compliance" };
  return { ok: true, reason: "attestation valid (TRUST the prover until inputs are revealed)" };
}

/** Auditor selective reveal: re-derive the commitment and re-run the predicate on the real inputs. */
export function revealAndCheck(att: Attestation, policy: Policy, inputs: DecisionInputs, nonce: string): {
  commitmentMatches: boolean;
  policyMatches: boolean;
  recomputedComplied: boolean;
  consistent: boolean;
} {
  const commitmentMatches = commit(inputs, nonce) === att.inputCommitment;
  const policyMatches = sha256(canon(policy)) === att.policyHash;
  const recomputedComplied = evaluatePolicy(inputs, policy).complied;
  return {
    commitmentMatches,
    policyMatches,
    recomputedComplied,
    consistent: commitmentMatches && policyMatches && recomputedComplied === att.complied,
  };
}
