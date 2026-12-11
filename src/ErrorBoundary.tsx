import { Component, type ErrorInfo, type ReactNode } from "react";

type State = { error: Error | null };

/** Keeps a render error from leaving a blank screen. Shows the message so it can be reported and fixed. */
export class ErrorBoundary extends Component<{ children: ReactNode }, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("Shadow Heist crashed while rendering", error, info.componentStack);
  }

  render() {
    if (!this.state.error) return this.props.children;
    return (
      <div className="crash-screen" role="alert">
        <h1>The vault jammed.</h1>
        <p>Something went wrong on this screen. Your funds and your match are safe on-chain. Reload to pick up where you left off.</p>
        <pre>{this.state.error.message}</pre>
        <button className="primary-button" onClick={() => window.location.reload()}>Reload the game</button>
      </div>
    );
  }
}
