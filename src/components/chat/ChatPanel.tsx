'use client';

import React, { useRef, useEffect, useState, useCallback } from 'react';
import {
  Box,
  Typography,
  Paper,
  Divider,
  useTheme,
  CircularProgress,
  Stack,
} from '@mui/material';
import {
  CloudUpload as UploadIcon,
} from '@mui/icons-material';
import { ChatMessage as ChatMessageType } from '@/types';
import { ChatMessage } from './ChatMessage';
import { ChatInput } from './ChatInput';

interface ChatPanelProps {
  messages: ChatMessageType[];
  onSendMessage: (content: string, image?: { file: File; dataUrl: string }) => void;
  isLoading: boolean;
  onImageDrop: (file: File, dataUrl: string) => void;
  externalImage: { file: File; dataUrl: string } | null;
  onExternalImageProcessed: () => void;
}

export function ChatPanel({ 
  messages, 
  onSendMessage, 
  isLoading, 
  onImageDrop,
  externalImage,
  onExternalImageProcessed 
}: ChatPanelProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const theme = useTheme();
  const [isDragOver, setIsDragOver] = useState(false);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Drag and drop handlers
  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    // Check if the dragged items contain files
    if (e.dataTransfer.types.includes('Files')) {
      setIsDragOver(true);
    }
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    // Only set drag over to false if leaving the chat panel entirely
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX;
    const y = e.clientY;
    
    if (x < rect.left || x > rect.right || y < rect.top || y > rect.bottom) {
      setIsDragOver(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);

    const files = Array.from(e.dataTransfer.files);
    const imageFile = files.find(file => file.type.startsWith('image/'));
    
    if (imageFile && onImageDrop) {
      // Process the image file and pass it to parent
      const reader = new FileReader();
      reader.onload = (event) => {
        const dataUrl = event.target?.result as string;
        onImageDrop(imageFile, dataUrl);
      };
      reader.readAsDataURL(imageFile);
    }
  }, [onImageDrop]);

  return (
    <Box 
      sx={{ 
        height: '100%', 
        display: 'flex', 
        flexDirection: 'column',
        backgroundColor: theme.palette.surface.main,
        position: 'relative',
      }}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      {/* Drag Overlay */}
      {isDragOver && (
        <Box
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(25, 118, 210, 0.1)',
            border: `2px dashed ${theme.palette.primary.main}`,
            borderRadius: 2,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            backdropFilter: 'blur(2px)',
          }}
        >
          <Box sx={{ textAlign: 'center', color: theme.palette.primary.main }}>
            <UploadIcon sx={{ fontSize: 48, mb: 2 }} />
            <Typography variant="h6" gutterBottom>
              Drop image here
            </Typography>
            <Typography variant="body2">
              Release to upload and create UI
            </Typography>
          </Box>
        </Box>
      )}
      {/* Header */}
      <Paper 
        elevation={0}
        sx={{ 
          p: 3,
          backgroundColor: theme.palette.surface.container,
          borderBottom: `1px solid ${theme.palette.outline.variant}`,
          borderRadius: 0,
        }}
      >
        <Typography 
          variant="h6" 
          component="h2"
          sx={{ 
            fontWeight: 600,
            mb: 0.5,
            color: theme.palette.text.primary,
          }}
        >
          AI UI Agent
        </Typography>
        <Typography 
          variant="body2" 
          sx={{ 
            color: theme.palette.text.secondary,
          }}
        >
          Describe the UI you want to create and I&apos;ll build it for you
        </Typography>
      </Paper>
      
      {/* Messages Container */}
      <Box 
        sx={{ 
          flex: 1, 
          overflow: 'auto',
          p: 2,
          backgroundColor: theme.palette.surface.main,
        }}
      >
        {messages.length === 0 ? (
          <Box 
            sx={{ 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              height: '100%',
              textAlign: 'center',
            }}
          >
            <Box>
              <Typography 
                variant="h6" 
                sx={{ 
                  color: theme.palette.text.primary,
                  mb: 1,
                  fontWeight: 500,
                }}
              >
                Welcome to AI UI Builder
              </Typography>
              <Typography 
                variant="body2" 
                sx={{ 
                  color: theme.palette.text.secondary,
                }}
              >
                Start by describing the UI component you&apos;d like to create
              </Typography>
            </Box>
          </Box>
        ) : (
          <Stack spacing={2}>
            {messages.map((message) => (
              <ChatMessage key={message.id} message={message} />
            ))}
            {isLoading && (
              <Box sx={{ display: 'flex', justifyContent: 'flex-start' }}>
                <Paper
                  elevation={1}
                  sx={{
                    backgroundColor: theme.palette.surface.containerHigh,
                    borderRadius: 3,
                    px: 2,
                    py: 1.5,
                    maxWidth: '80%',
                  }}
                >
                  <Typography 
                    variant="caption" 
                    sx={{ 
                      color: theme.palette.text.secondary,
                      fontWeight: 500,
                      mb: 1,
                      display: 'block',
                    }}
                  >
                    AI Agent
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <CircularProgress size={16} thickness={4} />
                    <Typography 
                      variant="body2" 
                      sx={{ color: theme.palette.text.secondary }}
                    >
                      Thinking...
                    </Typography>
                  </Box>
                </Paper>
              </Box>
            )}
            <div ref={messagesEndRef} />
          </Stack>
        )}
      </Box>
      
      <Divider />
      <ChatInput 
        onSendMessage={onSendMessage} 
        disabled={isLoading}
        externalImage={externalImage}
        onExternalImageProcessed={onExternalImageProcessed}
      />
    </Box>
  );
}
