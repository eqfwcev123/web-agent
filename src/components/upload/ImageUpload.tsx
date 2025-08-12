'use client';

import React, { useCallback, useState } from 'react';
import {
    Box,
    Typography,
    Paper,
    IconButton,
    Alert,
    LinearProgress,
    Chip,
} from '@mui/material';
import {
    CloudUpload as UploadIcon,
    Close as CloseIcon,
    Image as ImageIcon,
} from '@mui/icons-material';

interface ImageUploadProps {
    onImageUpload: (file: File, dataUrl: string) => void;
    onImageRemove?: () => void;
    maxSizeBytes?: number;
    acceptedTypes?: string[];
    currentImage?: string;
}

export function ImageUpload({
    onImageUpload,
    onImageRemove,
    maxSizeBytes = 5 * 1024 * 1024, // 5MB default
    acceptedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'],
    currentImage,
}: ImageUploadProps) {
    const [isDragActive, setIsDragActive] = useState(false);
    const [isUploading, setIsUploading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const validateFile = useCallback((file: File): string | null => {
        if (!acceptedTypes.includes(file.type)) {
            return `File type ${file.type} is not supported. Please upload: ${acceptedTypes.map(type => type.split('/')[1]).join(', ')}`;
        }

        if (file.size > maxSizeBytes) {
            return `File size (${(file.size / 1024 / 1024).toFixed(2)}MB) exceeds the maximum allowed size (${(maxSizeBytes / 1024 / 1024).toFixed(2)}MB)`;
        }

        return null;
    }, [acceptedTypes, maxSizeBytes]);

    const processFile = useCallback(async (file: File) => {
        const validationError = validateFile(file);
        if (validationError) {
            setError(validationError);
            return;
        }

        setIsUploading(true);
        setError(null);

        try {
            const reader = new FileReader();
            reader.onload = (e) => {
                const dataUrl = e.target?.result as string;
                onImageUpload(file, dataUrl);
                setIsUploading(false);
            };
            reader.onerror = () => {
                setError('Failed to read the file');
                setIsUploading(false);
            };
            reader.readAsDataURL(file);
        } catch {
            setError('An error occurred while processing the file');
            setIsUploading(false);
        }
    }, [validateFile, onImageUpload]);

    const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setIsDragActive(false);

        const files = Array.from(e.dataTransfer.files);
        if (files.length > 0) {
            processFile(files[0]);
        }
    }, [processFile]);

    const handleDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setIsDragActive(true);
    }, []);

    const handleDragLeave = useCallback((e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setIsDragActive(false);
    }, []);

    const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
        const files = Array.from(e.target.files || []);
        if (files.length > 0) {
            processFile(files[0]);
        }
    }, [processFile]);

    const handleRemove = useCallback(() => {
        onImageRemove?.();
        setError(null);
    }, [onImageRemove]);

    if (currentImage) {
        return (
            <Paper
                sx={{
                    p: 2,
                    border: 1,
                    borderColor: 'divider',
                    borderRadius: 2,
                    position: 'relative',
                    backgroundColor: 'background.paper',
                }}
            >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Box
                        component="img"
                        src={currentImage}
                        sx={{
                            width: 120,
                            height: 120,
                            objectFit: 'cover',
                            borderRadius: 1,
                            border: 1,
                            borderColor: 'divider',
                        }}
                        alt="Uploaded reference"
                    />
                    <Box sx={{ flex: 1 }}>
                        <Typography variant="subtitle1" gutterBottom>
                            Reference Image Uploaded
                        </Typography>
                        <Typography variant="body2" color="text.secondary" gutterBottom>
                            This image will be used as a reference for generating your UI design.
                        </Typography>
                        <Chip
                            icon={<ImageIcon />}
                            label="AI Reference"
                            color="primary"
                            size="small"
                        />
                    </Box>
                    <IconButton
                        onClick={handleRemove}
                        color="error"
                        sx={{ alignSelf: 'flex-start' }}
                    >
                        <CloseIcon />
                    </IconButton>
                </Box>
            </Paper>
        );
    }

    return (
        <Box>
            <Paper
                sx={{
                    p: 4,
                    border: 2,
                    borderStyle: 'dashed',
                    borderColor: isDragActive ? 'primary.main' : 'divider',
                    borderRadius: 2,
                    backgroundColor: isDragActive ? 'action.hover' : 'background.paper',
                    textAlign: 'center',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease-in-out',
                    '&:hover': {
                        backgroundColor: 'action.hover',
                        borderColor: 'primary.main',
                    },
                }}
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onClick={() => {
                    const input = document.createElement('input');
                    input.type = 'file';
                    input.accept = acceptedTypes.join(',');
                    input.onchange = (e) => handleFileInput(e as React.ChangeEvent<HTMLInputElement>);
                    input.click();
                }}
            >
                <Box sx={{ mb: 2 }}>
                    <UploadIcon
                        sx={{
                            fontSize: 48,
                            color: isDragActive ? 'primary.main' : 'text.secondary',
                            mb: 1,
                        }}
                    />
                </Box>

                <Typography variant="h6" gutterBottom>
                    {isDragActive ? 'Drop your image here' : 'Upload Reference Image'}
                </Typography>

                <Typography variant="body2" color="text.secondary" gutterBottom>
                    Drag & drop an image file here, or click to browse
                </Typography>

                <Typography variant="caption" color="text.secondary">
                    Supported formats: {acceptedTypes.map(type => type.split('/')[1].toUpperCase()).join(', ')}
                    • Max size: {(maxSizeBytes / 1024 / 1024).toFixed(0)}MB
                </Typography>

                {isUploading && (
                    <Box sx={{ mt: 2 }}>
                        <LinearProgress />
                        <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
                            Processing image...
                        </Typography>
                    </Box>
                )}
            </Paper>

            {error && (
                <Alert severity="error" sx={{ mt: 2 }}>
                    {error}
                </Alert>
            )}
        </Box>
    );
}
