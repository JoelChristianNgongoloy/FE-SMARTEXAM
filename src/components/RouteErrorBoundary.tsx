import { Component } from 'react';
import type { ErrorInfo, ReactNode } from 'react';
import i18n from '@/lib/i18n';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

/**
 * Route-level error boundary. Wraps layout outlets to catch
 * errors in individual route pages without crashing the whole app.
 */
export default class RouteErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('[RouteErrorBoundary]', error, errorInfo);
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) return this.props.fallback;

      return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-6">
          <p className="text-5xl font-extrabold text-error-500">{i18n.t('errorBoundary.oops')}</p>
          <h1 className="mt-4 text-xl font-bold text-black-900">{i18n.t('errorBoundary.title')}</h1>
          <p className="mt-2 text-sm text-white-500 max-w-sm">
            {i18n.t('errorBoundary.description')}
          </p>
          <div className="mt-6 flex gap-3">
            <button
              type="button"
              onClick={this.handleReset}
              className="px-5 py-2.5 rounded-lg border border-white-200 text-black-900 font-medium hover:bg-white-100 transition-colors"
            >
              {i18n.t('errorBoundary.retry')}
            </button>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-5 py-2.5 rounded-lg bg-primary-500 text-white font-semibold hover:bg-primary-600 transition-colors"
            >
              {i18n.t('errorBoundary.reload')}
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
