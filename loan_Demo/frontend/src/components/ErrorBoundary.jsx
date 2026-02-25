import { Component } from 'react';

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen grid place-items-center bg-slate-950 text-white">
          <div className="rounded-2xl bg-slate-900/80 p-10 shadow-soft text-center">
            <h1 className="text-2xl font-bold mb-2">Something went wrong</h1>
            <p className="text-slate-300">Please refresh the page or contact support.</p>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
