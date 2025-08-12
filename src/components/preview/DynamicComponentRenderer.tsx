'use client';

import React, { useMemo } from 'react';
import {
  Box,
  Alert,
  Typography,
  CircularProgress,
  Paper,
} from '@mui/material';
import { ErrorBoundary } from 'react-error-boundary';

interface DynamicComponentRendererProps {
  code: string;
  componentName?: string;
  onError?: (error: Error) => void;
  onSuccess?: () => void;
}

// Error fallback component
function ErrorFallback({ error }: { error: Error; resetErrorBoundary?: () => void }) {
  return (
    <Paper sx={{ p: 3, m: 2, backgroundColor: 'error.light', color: 'error.contrastText' }}>
      <Typography variant="h6" gutterBottom>
        Component Render Error
      </Typography>
      <Typography variant="body2" sx={{ fontFamily: 'monospace', mb: 2 }}>
        {error.message}
      </Typography>
      <Typography variant="caption">
        The AI will need to fix the generated code to resolve this issue.
      </Typography>
    </Paper>
  );
}

// Simple JSX evaluation for safe rendering
function evaluateSimpleJSX(code: string): React.ReactNode {
  // For now, return a placeholder that shows the generated code
  // This is a safe approach until we implement full dynamic rendering
  return (
    <Box sx={{ p: 3, backgroundColor: 'background.paper', borderRadius: 2, border: 1, borderColor: 'divider' }}>
      <Typography variant="h6" gutterBottom color="primary">
        Generated Component Preview
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
        The AI has generated the following component code:
      </Typography>
      <Paper sx={{ p: 2, backgroundColor: 'grey.100', fontFamily: 'monospace', fontSize: '0.875rem', maxHeight: 300, overflow: 'auto' }}>
        <pre style={{ margin: 0, whiteSpace: 'pre-wrap' }}>{code}</pre>
      </Paper>
      <Typography variant="caption" color="text.secondary" sx={{ mt: 2, display: 'block' }}>
        Dynamic rendering will be available in the next update.
      </Typography>
    </Box>
  );
}

export function DynamicComponentRenderer({
  code,
  onError,
  onSuccess,
}: DynamicComponentRendererProps) {
  const renderResult = useMemo(() => {
    if (!code || code.trim() === '') {
      return { component: null, error: null, loading: false };
    }

    try {
      // Simple JSX evaluation for safe Material-UI components
      const component = evaluateSimpleJSX(code);
      onSuccess?.();
      return { component, error: null, loading: false };
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown rendering error';
      onError?.(error instanceof Error ? error : new Error(errorMessage));
      return { component: null, error: errorMessage, loading: false };
    }
  }, [code, onError, onSuccess]);

  const { component, error, loading } = renderResult;

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', p: 4 }}>
        <CircularProgress />
        <Typography variant="body2" sx={{ ml: 2 }}>
          Rendering component...
        </Typography>
      </Box>
    );
  }

  if (error) {
    return (
      <Alert severity="error" sx={{ m: 2 }}>
        <Typography variant="subtitle2">Render Error</Typography>
        <Typography variant="body2" sx={{ fontFamily: 'monospace' }}>
          {error}
        </Typography>
      </Alert>
    );
  }

  if (!component) {
    return (
      <Box sx={{ p: 4, textAlign: 'center' }}>
        <Typography variant="body1" color="text.secondary">
          No component to render
        </Typography>
      </Box>
    );
  }

  return (
    <ErrorBoundary
      FallbackComponent={ErrorFallback}
      onError={(error: Error) => {
        onError?.(error);
      }}
    >
      <Box sx={{ p: 2 }}>
        {component}
      </Box>
    </ErrorBoundary>
  );
}
