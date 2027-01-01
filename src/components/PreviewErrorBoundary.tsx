import { Component, type ErrorInfo, type ReactNode } from 'react';
import { AlertTriangle, RotateCw } from 'lucide-react';
import { reportError } from '../lib/telemetry';

interface PreviewErrorBoundaryProps {
  elementName: string;
  children: ReactNode;
}

interface PreviewErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class PreviewErrorBoundary extends Component<
  PreviewErrorBoundaryProps,
  PreviewErrorBoundaryState
> {
  state: PreviewErrorBoundaryState = { hasError: false, message: '' };

  static getDerivedStateFromError(error: Error): PreviewErrorBoundaryState {
    return {
      hasError: true,
      message: error?.message || 'Unexpected rendering error in this preview.',
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    reportError(`preview:${this.props.elementName}`, error);
    if (import.meta.env.DEV) {
      console.error(`[LazyDev] Preview error in "${this.props.elementName}":`, info);
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex h-full w-full flex-col items-center justify-center gap-4 bg-poster p-8 text-center text-black">
          <div className="flex h-12 w-12 items-center justify-center border-[3px] border-black bg-yellow">
            <AlertTriangle className="h-6 w-6 text-black" strokeWidth={2} aria-hidden="true" />
          </div>
          <div className="max-w-md space-y-1.5">
            <h3 className="font-display text-2xl leading-none uppercase">
              Preview unavailable
            </h3>
            <p className="font-mono text-xs text-ink-muted">
              {this.props.elementName} failed to render on this device or browser
              (WebGL may be disabled). You can still inspect and copy the source code.
            </p>
            {this.state.message && (
              <p className="mt-2 truncate border border-black/20 bg-white px-2.5 py-1 font-mono text-[0.6875rem] text-ink-muted">
                {this.state.message}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={() => this.setState({ hasError: false, message: '' })}
            className="btn-signal inline-flex h-10 items-center gap-2 px-4 font-mono text-xs font-medium uppercase"
          >
            <RotateCw className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
            <span>Retry preview</span>
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
