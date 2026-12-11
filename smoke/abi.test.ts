import { readFileSync } from "node:fs";
import { Interface } from "ethers";
import { expect, it } from "vitest";
import { shadowHeistAbi } from "../src/chain";

// Every function and event the frontend calls must exist on the compiled contract with the same
// signature. A mismatch (for example bytes vs bytes32) makes the call revert with no reason.
it("matches the compiled ShadowHeistV2 ABI", () => {
  const artifact = JSON.parse(readFileSync("artifacts/contracts/ShadowHeistV2.sol/ShadowHeistV2.json", "utf8"));
  const compiled = new Interface(artifact.abi);
  const frontend = new Interface([...shadowHeistAbi]);

  for (const fragment of frontend.fragments) {
    if (fragment.type === "function") {
      const fn = frontend.getFunction((fragment as { name: string }).name)!;
      const match = compiled.getFunction(fn.format("sighash"));
      expect(match, `function ${fn.format("sighash")} is missing from the contract`).not.toBeNull();
      expect(match!.selector).toBe(fn.selector);
    }
    if (fragment.type === "event") {
      const ev = frontend.getEvent((fragment as { name: string }).name)!;
      expect(compiled.getEvent(ev.format("sighash")), `event ${ev.format("sighash")} is missing from the contract`).not.toBeNull();
    }
  }
});
