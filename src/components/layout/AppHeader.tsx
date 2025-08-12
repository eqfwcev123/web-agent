'use client';

import React from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Box,
  Chip,
  useTheme as useMuiTheme,
} from '@mui/material';
import {
  Brightness4 as DarkModeIcon,
  Brightness7 as LightModeIcon,
  BrightnessAuto as AutoModeIcon,
  Code as CodeIcon,
  GitHub as GitHubIcon,
  AutoAwesome as AIIcon,
  Palette as PaletteIcon,
} from '@mui/icons-material';
import { useTheme } from '@/theme/ThemeProvider';

export function AppHeader() {
  const muiTheme = useMuiTheme();
  const { themeMode, setThemeMode } = useTheme();

  const cycleTheme = () => {
    const modes = ['light', 'dark', 'system'] as const;
    const currentIndex = modes.indexOf(themeMode);
    const nextIndex = (currentIndex + 1) % modes.length;
    setThemeMode(modes[nextIndex]);
  };

  const getThemeIcon = () => {
    switch (themeMode) {
      case 'light':
        return <LightModeIcon />;
      case 'dark':
        return <DarkModeIcon />;
      case 'system':
        return <AutoModeIcon />;
    }
  };

  return (
    <AppBar 
      position="static" 
      elevation={1}
      sx={{
        backgroundColor: muiTheme.palette.surface.container,
        color: muiTheme.palette.text.primary,
        borderBottom: `1px solid ${muiTheme.palette.outline.variant}`,
      }}
    >
      <Toolbar sx={{ minHeight: '64px !important' }}>
        {/* Logo and Title */}
        <Box sx={{ display: 'flex', alignItems: 'center', flexGrow: 1 }}>
          <Box
            sx={{
              width: 40,
              height: 40,
              borderRadius: 2,
              background: `linear-gradient(135deg, ${muiTheme.palette.primary.main}, ${muiTheme.palette.secondary.main})`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              mr: 2,
            }}
          >
            <CodeIcon sx={{ color: 'white', fontSize: 24 }} />
          </Box>
          <Box>
            <Typography 
              variant="h6" 
              component="div" 
              sx={{ 
                fontWeight: 600,
                background: `linear-gradient(135deg, ${muiTheme.palette.primary.main}, ${muiTheme.palette.secondary.main})`,
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                lineHeight: 1.2,
              }}
            >
              AI UI Agent
            </Typography>
            <Typography 
              variant="caption" 
              sx={{ 
                color: muiTheme.palette.text.secondary,
                display: 'block',
                lineHeight: 1,
              }}
            >
              Real-time UI Development Tool
            </Typography>
          </Box>
        </Box>

        {/* Feature Chips - Hidden on mobile */}
        <Box sx={{ 
          display: { xs: 'none', md: 'flex' }, 
          alignItems: 'center', 
          gap: 1,
          mr: 2,
        }}>
          <Chip
            icon={<AIIcon sx={{ fontSize: 16 }} />}
            label="AI Powered"
            size="small"
            sx={{
              backgroundColor: muiTheme.palette.primary.light,
              color: muiTheme.palette.primary.dark,
              fontWeight: 500,
              '& .MuiChip-icon': {
                color: muiTheme.palette.primary.main,
              },
            }}
          />
          <Chip
            icon={<CodeIcon sx={{ fontSize: 16 }} />}
            label="Live Code"
            size="small"
            sx={{
              backgroundColor: muiTheme.palette.success.light,
              color: muiTheme.palette.success.dark,
              fontWeight: 500,
              '& .MuiChip-icon': {
                color: muiTheme.palette.success.main,
              },
            }}
          />
          <Chip
            icon={<PaletteIcon sx={{ fontSize: 16 }} />}
            label="Modern UI"
            size="small"
            sx={{
              backgroundColor: muiTheme.palette.secondary.light,
              color: muiTheme.palette.secondary.dark,
              fontWeight: 500,
              '& .MuiChip-icon': {
                color: muiTheme.palette.secondary.main,
              },
            }}
          />
        </Box>

        {/* Action Buttons */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <IconButton
            onClick={cycleTheme}
            color="inherit"
            sx={{
              color: muiTheme.palette.text.secondary,
              '&:hover': {
                backgroundColor: muiTheme.palette.action.hover,
                color: muiTheme.palette.text.primary,
              },
              transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
            }}
            title={`Theme: ${themeMode}`}
          >
            {getThemeIcon()}
          </IconButton>
          
          <IconButton
            color="inherit"
            href="https://github.com/eqfwcev123/web-agent"
            target="_blank"
            rel="noopener noreferrer"
            sx={{
              color: muiTheme.palette.text.secondary,
              '&:hover': {
                backgroundColor: muiTheme.palette.action.hover,
                color: muiTheme.palette.text.primary,
              },
              transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
            }}
            title="View on GitHub"
          >
            <GitHubIcon />
          </IconButton>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
