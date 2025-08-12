'use client';

import React, { useState, useEffect } from 'react';
import { 
  Box, 
  Typography, 
  Button, 
  Paper, 
  Alert,
  Stack
} from '@mui/material';
import { reactBundler } from '../../lib/reactBundler';

export default function SimpleWasmTest() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string>('');
  const [error, setError] = useState<string>('');

  const testJsxTransformation = async () => {
    setLoading(true);
    setError('');
    setResult('');

    try {
      console.log('🧪 Testing JSX Transformation...');

      // Test simple JSX
      const simpleJsx = '<Button variant="contained">Click me</Button>';
      const transformed = await reactBundler.transformJSX(simpleJsx);
      
      setResult(transformed);
      console.log('✅ JSX Transformation successful!');
      console.log('Input:', simpleJsx);
      console.log('Output:', transformed);
    } catch (err) {
      console.error('❌ Test failed:', err);
      setError(err instanceof Error ? err.message : 'Unknown error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    testJsxTransformation();
  }, []);

  return (
    <Box sx={{ p: 3, maxWidth: 800, mx: 'auto' }}>
      <Typography variant="h4" gutterBottom color="primary">
        🦀 Simple WASM JSX Test
      </Typography>
      
      <Typography variant="body1" color="text.secondary" paragraph>
        Testing basic JSX transformation with the Rust WASM module.
      </Typography>

      {loading && (
        <Alert severity="info" sx={{ mb: 2 }}>
          Testing JSX transformation...
        </Alert>
      )}

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          Error: {error}
        </Alert>
      )}

      {result && (
        <Stack spacing={2}>
          <Typography variant="h6">
            ✅ Transformation Result:
          </Typography>
          <Paper sx={{ p: 2, bgcolor: 'grey.50' }}>
            <Typography variant="subtitle2" gutterBottom>
              Input JSX:
            </Typography>
            <Typography variant="body2" component="pre" sx={{ fontSize: '0.9rem', mb: 2 }}>
              {'<Button variant="contained">Click me</Button>'}
            </Typography>
            
            <Typography variant="subtitle2" gutterBottom color="primary">
              Transformed Output:
            </Typography>
            <Typography variant="body2" component="pre" sx={{ fontSize: '0.9rem', bgcolor: 'primary.50', p: 1 }}>
              {result}
            </Typography>
          </Paper>
          
          <Button
            variant="contained"
            onClick={testJsxTransformation}
            disabled={loading}
          >
            Run Test Again
          </Button>
        </Stack>
      )}
    </Box>
  );
}
