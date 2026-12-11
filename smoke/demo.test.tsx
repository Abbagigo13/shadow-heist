// @vitest-environment jsdom
import { StrictMode } from "react";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import App from "../src/App";

class FakeAudio {
  state = "running";
  currentTime = 0;
  destination = {};
  resume() {}
  createOscillator() { return { connect(n: unknown) { return n; }, start() {}, stop() {}, frequency: { setValueAtTime() {}, exponentialRampToValueAtTime() {}, linearRampToValueAtTime() {} }, type: "sine" }; }
  createGain() { return { connect(n: unknown) { return n; }, gain: { setValueAtTime() {}, exponentialRampToValueAtTime() {}, linearRampToValueAtTime() {}, cancelScheduledValues() {} } }; }
}

beforeEach(() => {
  vi.useFakeTimers();
  (window as unknown as { AudioContext: unknown }).AudioContext = FakeAudio;
  window.scrollTo = () => {};
  (window as unknown as { IntersectionObserver: unknown }).IntersectionObserver = class { observe() {} disconnect() {} };
});
afterEach(() => { cleanup(); vi.useRealTimers(); });

const click = (text: RegExp) => act(() => { fireEvent.click(screen.getByText(text).closest("button")!); });
const advance = (ms: number) => act(() => { vi.advanceTimersByTime(ms); });

it("plays a full demo best-of-three without the screen going blank", () => {
  const errors: unknown[] = [];
  const spy = vi.spyOn(console, "error").mockImplementation((...args) => { errors.push(args); });
  render(<StrictMode><App /></StrictMode>);
  click(/Enter the vault/);
  click(/Create a vault/);
  click(/Simulate rival joining/);
  click(/Enter the vault/);
  for (let round = 1; round <= 3; round++) {
    act(() => { fireEvent.click(screen.getByRole("heading", { name: "Steal" }).closest("button")!); });
    click(/Seal my move/);
    advance(4000);
    advance(3000);
    expect(document.body.textContent?.length ?? 0).toBeGreaterThan(50);
    if (round < 3) click(/Open next round/);
  }
  expect(document.body.textContent).toMatch(/MATCH COMPLETE/);
  // let the 20s timer run in a fresh round too
  spy.mockRestore();
  console.log("console errors:", JSON.stringify(errors).slice(0, 800));
  expect(errors.length).toBe(0);
});

it("survives the countdown auto-seal", () => {
  render(<StrictMode><App /></StrictMode>);
  click(/Enter the vault/);
  click(/Create a vault/);
  click(/Simulate rival joining/);
  click(/Enter the vault/);
  advance(21000);
  advance(5000);
  expect(document.body.textContent?.length ?? 0).toBeGreaterThan(50);
});

it("opens docs and goes back", () => {
  render(<App />);
  click(/^Docs$/);
  expect(document.body.textContent).toMatch(/end to end/);
  click(/Back to the game/);
  expect(document.body.textContent).toMatch(/vault/i);
});
