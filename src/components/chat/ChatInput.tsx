'use client';

import React, { useState, KeyboardEvent, useRef, useEffect } from 'react';
import {
  Box,
  TextField,
  IconButton,
  useTheme,
  InputAdornment,
  Collapse,
  Typography,
  Chip,
  Tooltip,
} from '@mui/material';
import {
  Send as SendIcon,
  AttachFile as AttachIcon,
  Image as ImageIcon,
  Code as CodeIcon,
  Dashboard as DashboardIcon,
  Login as LoginIcon,
  Close as CloseIcon,
} from '@mui/icons-material';
import { ImageUpload } from '@/components/upload/ImageUpload';

interface ChatInputProps {
  onSendMessage: (message: string, image?: { file: File; dataUrl: string }) => void;
  disabled?: boolean;
  externalImage?: { file: File; dataUrl: string } | null; // External image to set
  onExternalImageProcessed?: () => void; // Callback when external image is processed
}

interface QuickPrompt {
  id: string;
  label: string;
  prompt: string;
  icon: React.ReactNode;
}

const quickPrompts: QuickPrompt[] = [
  {
    id: 'login',
    label: 'Login Form',
    prompt: 'Create a modern Material Design login form with email and password fields, including proper validation styling and accessibility features.',
    icon: <LoginIcon />,
  },
  {
    id: 'dashboard',
    label: 'Dashboard',
    prompt: 'Design a responsive analytics dashboard with statistics cards, charts, and a clean Material Design 3 layout.',
    icon: <DashboardIcon />,
  },
  {
    id: 'form',
    label: 'Contact Form',
    prompt: 'Build a comprehensive contact form with name, email, subject, and message fields using Material Design components.',
    icon: <CodeIcon />,
  },
  {
    id: 'card',
    label: 'Product Card',
    prompt: 'Create a product card component with image, title, description, price, and action buttons following Material Design principles.',
    icon: <ImageIcon />,
  },
];

export function ChatInput({ onSendMessage, disabled = false, externalImage, onExternalImageProcessed }: ChatInputProps) {
  const [message, setMessage] = useState('');
  const [uploadedImage, setUploadedImage] = useState<File | null>(null);
  const [imageDataUrl, setImageDataUrl] = useState<string | null>(null);
  const [showImageUpload, setShowImageUpload] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const theme = useTheme();

  // Handle external image drops from ChatPanel
  useEffect(() => {
    if (externalImage && !uploadedImage) {
      setUploadedImage(externalImage.file);
      setImageDataUrl(externalImage.dataUrl);
      onExternalImageProcessed?.();
    }
  }, [externalImage, uploadedImage, onExternalImageProcessed]);

  const handleSend = () => {
    if ((message.trim() || uploadedImage) && !disabled) {
      const imageToSend = uploadedImage && imageDataUrl ? { file: uploadedImage, dataUrl: imageDataUrl } : undefined;
      onSendMessage(message.trim() || 'Please create a UI based on the uploaded image.', imageToSend);
      setMessage('');
      setUploadedImage(null);
      setImageDataUrl(null);
      setShowImageUpload(false);
    }
  };

  const handleKeyPress = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleImageUpload = (file: File, dataUrl: string) => {
    setUploadedImage(file);
    setImageDataUrl(dataUrl);
    setShowImageUpload(false);
  };

  const handleImageRemove = () => {
    setUploadedImage(null);
    setImageDataUrl(null);
  };

  const handleQuickPrompt = (prompt: string) => {
    setMessage(prompt);
  };

  const handleAttachClick = () => {
    // Direct file input trigger instead of showing menu
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const hasContent = message.trim() || uploadedImage;

  return (
    <Box 
      sx={{ 
        backgroundColor: theme.palette.surface.container,
        borderTop: `1px solid ${theme.palette.outline.variant}`,
      }}
    >
      {/* Image Upload Area */}
      <Collapse in={showImageUpload}>
        <Box sx={{ p: 2, pb: 0 }}>
          <ImageUpload
            onImageUpload={handleImageUpload}
            onImageRemove={handleImageRemove}
            currentImage={imageDataUrl || undefined}
          />
        </Box>
      </Collapse>

      {/* Uploaded Image Preview */}
      {uploadedImage && imageDataUrl && (
        <Box sx={{ p: 2, pb: 0 }}>
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 2,
              p: 2,
              backgroundColor: theme.palette.surface.variant,
              borderRadius: 2,
              border: `1px solid ${theme.palette.outline.variant}`,
            }}
          >
            <Box
              component="img"
              src={imageDataUrl}
              sx={{
                width: 60,
                height: 60,
                objectFit: 'cover',
                borderRadius: 1,
                border: `1px solid ${theme.palette.outline.variant}`,
              }}
              alt="Reference"
            />
            <Box sx={{ flex: 1 }}>
              <Typography variant="subtitle2" gutterBottom>
                Reference Image Attached
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {uploadedImage.name} ({(uploadedImage.size / 1024).toFixed(1)} KB)
              </Typography>
            </Box>
            <IconButton size="small" onClick={handleImageRemove} color="error">
              <CloseIcon />
            </IconButton>
          </Box>
        </Box>
      )}

      {/* Quick Prompts */}
      <Box sx={{ p: 2, pb: 1 }}>
        <Typography variant="caption" color="text.secondary" sx={{ mb: 1, display: 'block' }}>
          Quick Start:
        </Typography>
        <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
          {quickPrompts.slice(0, 4).map((prompt) => (
            <Chip
              key={prompt.id}
              label={prompt.label}
              variant="outlined"
              size="small"
              onClick={() => handleQuickPrompt(prompt.prompt)}
              sx={{
                '&:hover': {
                  backgroundColor: theme.palette.action.hover,
                },
              }}
            />
          ))}
        </Box>
      </Box>

      {/* Input Area */}
      <Box sx={{ p: 2, pt: 0 }}>
        <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
          <TextField
            fullWidth
            multiline
            maxRows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={handleKeyPress}
            placeholder={uploadedImage ? "Describe what you want to create based on this image..." : "Describe the UI you want to create..."}
            disabled={disabled}
            variant="outlined"
            size="small"
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: 3,
                backgroundColor: theme.palette.surface.main,
                '& fieldset': {
                  borderColor: uploadedImage ? theme.palette.primary.main : theme.palette.outline.variant,
                  borderWidth: uploadedImage ? 2 : 1,
                },
                '&:hover fieldset': {
                  borderColor: theme.palette.outline.main,
                },
                '&.Mui-focused fieldset': {
                  borderColor: theme.palette.primary.main,
                  borderWidth: 2,
                },
              },
              '& .MuiInputBase-input': {
                '&::placeholder': {
                  color: theme.palette.text.secondary,
                  opacity: 1,
                },
              },
            }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Tooltip title="Upload reference image">
                    <IconButton
                      size="small"
                      disabled={disabled}
                      onClick={handleAttachClick}
                      sx={{ 
                        color: theme.palette.text.secondary,
                        '&:hover': {
                          backgroundColor: theme.palette.action.hover,
                        },
                      }}
                    >
                      <AttachIcon fontSize="small" />
                    </IconButton>
                  </Tooltip>
                </InputAdornment>
              ),
            }}
          />
          
          <Tooltip title={hasContent ? "Send message" : "Enter a message or upload an image"}>
            <span>
              <IconButton
                onClick={handleSend}
                disabled={disabled || !hasContent}
                sx={{
                  backgroundColor: hasContent ? theme.palette.primary.main : theme.palette.action.disabled,
                  color: hasContent ? theme.palette.primary.contrastText : theme.palette.action.disabled,
                  width: 40,
                  height: 40,
                  flexShrink: 0, // Prevent button from shrinking
                  '&:hover': {
                    backgroundColor: hasContent ? theme.palette.primary.dark : theme.palette.action.disabled,
                  },
                  '&.Mui-disabled': {
                    backgroundColor: theme.palette.action.disabled,
                    color: theme.palette.text.disabled,
                  },
                  transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
                }}
              >
                <SendIcon fontSize="small" />
              </IconButton>
            </span>
          </Tooltip>
        </Box>
      </Box>

      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        style={{ display: 'none' }}
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
              const dataUrl = event.target?.result as string;
              handleImageUpload(file, dataUrl);
            };
            reader.readAsDataURL(file);
          }
          // Reset the input value so the same file can be selected again
          e.target.value = '';
        }}
      />
    </Box>
  );
}
