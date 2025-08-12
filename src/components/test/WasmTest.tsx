'use client';

import React, { useState } from 'react';
import { Box, Typography, Button, TextField, Paper, Alert } from '@mui/material';
import { reactBundler } from '@/lib/reactBundler';

export function WasmTest() {
    const [greeting, setGreeting] = useState<string>('');
    const [mathResult, setMathResult] = useState<number | null>(null);
    const [files, setFiles] = useState<string>('');
    const [jsxInput, setJsxInput] = useState<string>('<div>Hello World</div>');
    const [transformedJSX, setTransformedJSX] = useState<string>('');
    const [error, setError] = useState<string>('');
    const [loading, setLoading] = useState<boolean>(false);

    const testGreeting = async () => {
        try {
            setLoading(true);
            setError('');
            const result = await reactBundler.testGreeting('React Builder');
            setGreeting(result);
        } catch (err) {
            setError(`Greeting test failed: ${err}`);
        } finally {
            setLoading(false);
        }
    };

    const testMath = async () => {
        try {
            setLoading(true);
            setError('');
            const result = await reactBundler.testMath(5, 3);
            setMathResult(result);
        } catch (err) {
            setError(`Math test failed: ${err}`);
        } finally {
            setLoading(false);
        }
    };

    const testFileSystem = async () => {
        try {
            setLoading(true);
            setError('');

            // Add some test files
            await reactBundler.addFile('App.tsx', 'function App() { return <div>Hello</div>; }');
            await reactBundler.addFile('Button.tsx', 'function Button() { return <button>Click</button>; }');

            // List files
            const filesList = await reactBundler.listFiles();
            setFiles(filesList);
        } catch (err) {
            setError(`File system test failed: ${err}`);
        } finally {
            setLoading(false);
        }
    };

    const testJSXTransform = async () => {
        try {
            setLoading(true);
            setError('');

            const result = await reactBundler.transformJSX(jsxInput);
            setTransformedJSX(result);
        } catch (err) {
            setError(`JSX transform failed: ${err}`);
        } finally {
            setLoading(false);
        }
    };

    return (
        <Paper sx={{ p: 3, m: 2 }}>
            <Typography variant="h5" gutterBottom>
                🦀 WASM React Bundler Test
            </Typography>

            {error && (
                <Alert severity="error" sx={{ mb: 2 }}>
                    {error}
                </Alert>
            )}

            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                {/* Greeting Test */}
                <Box>
                    <Typography variant="h6">1. Greeting Test</Typography>
                    <Button
                        variant="contained"
                        onClick={testGreeting}
                        disabled={loading}
                        sx={{ mr: 2, mb: 1 }}
                    >
                        Test Greeting
                    </Button>
                    {greeting && (
                        <Typography variant="body2" sx={{ mt: 1, p: 1, bgcolor: 'success.light', borderRadius: 1 }}>
                            Result: {greeting}
                        </Typography>
                    )}
                </Box>

                {/* Math Test */}
                <Box>
                    <Typography variant="h6">2. Math Test (5 + 3)</Typography>
                    <Button
                        variant="contained"
                        onClick={testMath}
                        disabled={loading}
                        sx={{ mr: 2, mb: 1 }}
                    >
                        Test Math
                    </Button>
                    {mathResult !== null && (
                        <Typography variant="body2" sx={{ mt: 1, p: 1, bgcolor: 'success.light', borderRadius: 1 }}>
                            Result: {mathResult}
                        </Typography>
                    )}
                </Box>

                {/* File System Test */}
                <Box>
                    <Typography variant="h6">3. Virtual File System Test</Typography>
                    <Button
                        variant="contained"
                        onClick={testFileSystem}
                        disabled={loading}
                        sx={{ mr: 2, mb: 1 }}
                    >
                        Test File System
                    </Button>
                    {files && (
                        <Typography variant="body2" sx={{ mt: 1, p: 1, bgcolor: 'success.light', borderRadius: 1 }}>
                            Files: {files}
                        </Typography>
                    )}
                </Box>

                {/* JSX Transform Test */}
                <Box>
                    <Typography variant="h6">4. JSX Transform Test</Typography>
                    <TextField
                        fullWidth
                        label="JSX Input"
                        value={jsxInput}
                        onChange={(e) => setJsxInput(e.target.value)}
                        sx={{ mb: 1 }}
                    />
                    <Button
                        variant="contained"
                        onClick={testJSXTransform}
                        disabled={loading}
                        sx={{ mr: 2, mb: 1 }}
                    >
                        Transform JSX
                    </Button>
                    {transformedJSX && (
                        <Typography
                            variant="body2"
                            component="pre"
                            sx={{
                                mt: 1,
                                p: 1,
                                bgcolor: 'success.light',
                                borderRadius: 1,
                                fontFamily: 'monospace',
                                whiteSpace: 'pre-wrap'
                            }}
                        >
                            {transformedJSX}
                        </Typography>
                    )}
                </Box>
            </Box>
        </Paper>
    );
}
