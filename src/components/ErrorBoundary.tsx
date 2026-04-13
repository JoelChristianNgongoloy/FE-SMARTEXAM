import { Component } from 'react';
import type { ErrorInfo, ReactNode } from 'react';
import i18n from '@/lib/i18n';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

export default class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('[ErrorBoundary]', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex flex-col items-center justify-center min-h-screen text-center px-6">
          <p className="text-6xl font-extrabold text-error-500">{i18n.t('appError.oops')}</p>
          <h1 className="mt-4 text-2xl font-bold text-black-900">{i18n.t('appError.title')}</h1>
          <p className="mt-2 text-sm text-white-500 max-w-sm">
            {i18n.t('appError.description')}
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-6 px-6 py-2.5 rounded-lg bg-primary-500 text-white font-semibold hover:bg-primary-600 transition-colors"
          >
            {i18n.t('appError.reload')}
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
