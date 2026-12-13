'use client';

import React from 'react';
import { BrokenState } from './BrokenState';

export interface ApiErrorBoundaryProps {
  children: React.ReactNode;
  title?: string;
  description?: string;
  retryLabel?: string;
  contactHref?: string;
  contactLabel?: string;
  fallback?: React.ReactNode;
  onReset?: () => void;
}

interface ApiErrorBoundaryState {
  hasError: boolean;
  errorMessage?: string;
}

/**
 * Client React Error Boundary wrapping API-driven sections (booking wizard,
 * package previews, admin console tabs) to catch unexpected runtime errors
 * and present an actionable recovery UI instead of a blank screen.
 */
export class ApiErrorBoundary extends React.Component<
  ApiErrorBoundaryProps,
  ApiErrorBoundaryState
> {
  constructor(props: ApiErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): ApiErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error?.message,
    };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('[ApiErrorBoundary] Caught component error:', error, errorInfo);
  }

  handleReset = () => {
    this.setState({ hasError: false, errorMessage: undefined });
    this.props.onReset?.();
  };

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <BrokenState
          title={this.props.title || 'Unable to Load Interactive Section'}
          description={
            this.props.description ||
            'Something unexpected happened while preparing this view. Please try reloading or message our studio directly on WhatsApp.'
          }
          onRetry={this.handleReset}
          retryLabel={this.props.retryLabel || 'Try Again'}
          contactHref={this.props.contactHref}
          contactLabel={this.props.contactLabel}
        />
      );
    }

    return this.props.children;
  }
}
