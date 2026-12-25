import { Component, type ReactNode } from 'react';

export class ErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <p role="alert" style={{ padding: 24, textAlign: 'center', color: '#9AA3B2' }}>
        Something went wrong. Please refresh the page.
      </p>
    );
  }
}
