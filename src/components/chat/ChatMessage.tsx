'use client';

import React from 'react';
import {
  Box,
  Paper,
  Typography,
  Avatar,
  useTheme,
} from '@mui/material';
import {
  Person as UserIcon,
  AutoAwesome as AIIcon,
} from '@mui/icons-material';
import { ChatMessage as ChatMessageType } from '@/types';

interface ChatMessageProps {
  message: ChatMessageType;
}

export function ChatMessage({ message }: ChatMessageProps) {
  const theme = useTheme();
  const isUser = message.role === 'user';
  
  // Calculate adaptive border radius based on content length
  const contentLength = message.content.length;
  const isShortMessage = contentLength < 50;
  
  // Use smaller radius for short messages, larger for long ones
  const borderRadius = isShortMessage ? 1.5 : 2.5; // 12px for short, 20px for long
  
  // Better padding based on message length
  const paddingX = isShortMessage ? 2.5 : 3;
  const paddingY = isShortMessage ? 1.25 : 1.75;

  return (
    <Box
      sx={{
        display: 'flex',
        width: '100%',
        justifyContent: isUser ? 'flex-end' : 'flex-start',
        mb: isShortMessage ? 1.5 : 2, // Less margin for short messages
      }}
    >
      <Box
        sx={{
          display: 'flex',
          alignItems: 'flex-start',
          maxWidth: isShortMessage ? '60%' : '80%', // Smaller max width for short messages
          gap: 1.5, // Slightly more gap between avatar and message
          flexDirection: isUser ? 'row-reverse' : 'row',
        }}
      >
        {/* Avatar */}
        <Avatar
          sx={{
            width: 32,
            height: 32,
            backgroundColor: isUser 
              ? theme.palette.primary.main 
              : theme.palette.secondary.main,
          }}
        >
          {isUser ? (
            <UserIcon sx={{ fontSize: 18 }} />
          ) : (
            <AIIcon sx={{ fontSize: 18 }} />
          )}
        </Avatar>

        {/* Message Content */}
        <Paper
          elevation={1}
          sx={{
            backgroundColor: isUser
              ? theme.palette.primary.main
              : theme.palette.surface.containerHigh,
            color: isUser
              ? theme.palette.primary.contrastText
              : theme.palette.text.primary,
            borderRadius: borderRadius,
            px: paddingX,
            py: paddingY,
            minWidth: isShortMessage ? '60px' : 'auto', // Ensure minimum width for very short messages
            position: 'relative',
            transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)', // Smooth hover transition
            '&:hover': {
              elevation: 2,
              transform: 'translateY(-1px)',
            },
            // More refined chat bubble tails
            '&::before': isUser ? {
              content: '""',
              position: 'absolute',
              top: 12,
              right: -6,
              width: 0,
              height: 0,
              borderLeft: `6px solid ${theme.palette.primary.main}`,
              borderTop: '6px solid transparent',
              borderBottom: '6px solid transparent',
            } : {
              content: '""',
              position: 'absolute',
              top: 12,
              left: -6,
              width: 0,
              height: 0,
              borderRight: `6px solid ${theme.palette.surface.containerHigh}`,
              borderTop: '6px solid transparent',
              borderBottom: '6px solid transparent',
            },
          }}
        >
          <Typography
            variant="caption"
            sx={{
              fontWeight: 600,
              mb: isShortMessage ? 0.25 : 0.5, // Less spacing for short messages
              display: 'block',
              color: isUser
                ? 'rgba(255, 255, 255, 0.8)'
                : theme.palette.text.secondary,
            }}
          >
            {isUser ? 'You' : 'AI Agent'}
          </Typography>
          
          <Typography
            variant="body2"
            sx={{
              whiteSpace: 'pre-wrap',
              lineHeight: 1.4, // Slightly tighter line height
              mb: isShortMessage ? 0.5 : 1, // Adaptive bottom margin
            }}
          >
            {message.content}
          </Typography>

          {/* Display uploaded image if present */}
          {message.imageFile && (
            <Box
              sx={{
                mt: 1,
                mb: 1,
                borderRadius: 1,
                overflow: 'hidden',
                border: `1px solid ${isUser ? 'rgba(255, 255, 255, 0.3)' : theme.palette.outline.variant}`,
              }}
            >
              <Box
                component="img"
                src={URL.createObjectURL(message.imageFile)}
                alt="Uploaded reference"
                sx={{
                  maxWidth: '100%',
                  height: 'auto',
                  maxHeight: 200,
                  objectFit: 'cover',
                  display: 'block',
                }}
              />
              <Typography
                variant="caption"
                sx={{
                  display: 'block',
                  p: 0.5,
                  backgroundColor: isUser ? 'rgba(255, 255, 255, 0.1)' : theme.palette.surface.variant,
                  color: isUser ? 'rgba(255, 255, 255, 0.8)' : theme.palette.text.secondary,
                  fontSize: '0.65rem',
                }}
              >
                📎 {message.imageFile.name}
              </Typography>
            </Box>
          )}
          
          <Typography
            variant="caption"
            sx={{
              opacity: 0.7,
              fontSize: '0.7rem', // Slightly smaller timestamp
              color: isUser
                ? 'rgba(255, 255, 255, 0.6)'
                : theme.palette.text.secondary,
            }}
          >
            {message.timestamp.toLocaleTimeString()}
          </Typography>
        </Paper>
      </Box>
    </Box>
  );
}
