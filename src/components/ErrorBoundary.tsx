import { Component, ErrorInfo, ReactNode } from 'react';
import { AlertCircle } from 'lucide-react';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <div
          className="flex flex-col items-center justify-center py-24 animate-fade-in"
          role="alert"
        >
          <div className="w-16 h-16 rounded-[20px] bg-[var(--danger-subtle)] border border-[var(--danger)]/20 flex items-center justify-center mb-4">
            <AlertCircle className="w-8 h-8 text-[var(--danger)]" />
          </div>
          <h2 className="text-[22px] font-bold text-[var(--text-primary)] mb-2">
            Something went wrong
          </h2>
          <p className="text-[15px] text-[var(--text-secondary)] text-center max-w-md mb-4">
            An unexpected error occurred while rendering this section.
          </p>
          {this.state.error && (
            <details className="text-xs text-[var(--text-tertiary)] mb-6 max-w-lg">
              <summary className="cursor-pointer hover:text-[var(--text-secondary)]">
                Error details
              </summary>
              <pre className="mt-2 p-3 bg-[var(--surface)] rounded-lg overflow-auto text-left">
                {this.state.error.message}
              </pre>
            </details>
          )}
          <button
            onClick={() => window.location.reload()}
            className="px-5 py-2.5 bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-white text-sm font-semibold rounded-[10px] transition-all duration-200"
          >
            Reload page
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;