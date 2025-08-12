'use client'

import React, { useState } from 'react'
import {
  Box,
  Paper,
  Typography,
  Tabs,
  Tab,
  IconButton,
  Tooltip,
  Divider,
  useTheme,
} from '@mui/material'
import {
  Visibility as PreviewIcon,
  Code as CodeIcon,
  Smartphone as SmartphoneIcon,
  Tablet as TabletIcon,
  Monitor as DesktopIcon,
  Refresh as RefreshIcon,
  Fullscreen as FullscreenIcon,
} from '@mui/icons-material'
import { DynamicComponentRenderer } from '@/components/preview/DynamicComponentRenderer'
import { VSCodeEditor } from '@/components/editor/VSCodeEditor'

interface UIPreviewPanelProps {
  children?: React.ReactNode
  code?: string
  isLoading?: boolean
}

type ViewMode = 'preview' | 'code'
type DeviceType = 'mobile' | 'tablet' | 'desktop'

// Helper function to extract component name from generated code
const extractComponentName = (code: string): string | null => {
  // Look for function component pattern: function ComponentName or const ComponentName
  const functionMatch = code.match(/(?:function|const)\s+([A-Z][a-zA-Z0-9]*)/);
  if (functionMatch) return functionMatch[1];
  
  // Look for export default pattern
  const exportMatch = code.match(/export\s+default\s+(?:function\s+)?([A-Z][a-zA-Z0-9]*)/);
  if (exportMatch) return exportMatch[1];
  
  return null;
};

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function TabPanel({ children, value, index, ...other }: TabPanelProps) {
  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`preview-tabpanel-${index}`}
      aria-labelledby={`preview-tab-${index}`}
      {...other}
      style={{ height: '100%', overflow: 'hidden' }}
    >
      {value === index && children}
    </div>
  );
}

export function UIPreviewPanel({ children, code, isLoading = false }: UIPreviewPanelProps) {
  const theme = useTheme()
  const [viewMode, setViewMode] = useState<ViewMode>('preview')
  const [deviceType, setDeviceType] = useState<DeviceType>('desktop')
  const [refreshKey, setRefreshKey] = useState(0)

  const getDeviceContainerStyle = () => {
    const baseStyle = {
      margin: '0 auto',
      transition: 'all 0.3s ease-in-out',
      height: '100%',
      overflow: 'auto',
    }

    switch (deviceType) {
      case 'mobile':
        return {
          ...baseStyle,
          maxWidth: '375px',
          padding: '16px',
        }
      case 'tablet':
        return {
          ...baseStyle,
          maxWidth: '768px',
          padding: '24px',
        }
      case 'desktop':
        return {
          ...baseStyle,
          width: '100%',
          padding: '32px',
        }
      default:
        return baseStyle
    }
  }

  const getDeviceIcon = (device: DeviceType) => {
    switch (device) {
      case 'mobile':
        return <SmartphoneIcon />
      case 'tablet':
        return <TabletIcon />
      case 'desktop':
        return <DesktopIcon />
    }
  }

  const handleRefresh = () => {
    setRefreshKey(prev => prev + 1)
  }

  const EmptyState = () => (
    <Box
      sx={{
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        p: 4,
      }}
    >
      <Box>
        <Box sx={{ fontSize: '4rem', mb: 2, opacity: 0.5 }}>🎨</Box>
        <Typography variant="h5" gutterBottom color="text.secondary">
          Ready to Build
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 400 }}>
          Start chatting with the AI agent to create your UI components. 
          You can also upload reference images for inspiration!
        </Typography>
      </Box>
    </Box>
  )

  return (
    <Paper
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: theme.palette.surface.main,
        borderRadius: 0,
        overflow: 'hidden',
      }}
    >
      {/* Header with Tabs and Controls */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          px: 2,
          py: 1,
          borderBottom: `1px solid ${theme.palette.outline.variant}`,
          backgroundColor: theme.palette.surface.variant,
        }}
      >
        <Tabs
          value={viewMode === 'preview' ? 0 : 1}
          onChange={(_, newValue) => setViewMode(newValue === 0 ? 'preview' : 'code')}
          aria-label="preview mode tabs"
        >
          <Tab
            icon={<PreviewIcon />}
            label="Preview"
            iconPosition="start"
            sx={{ minHeight: 48 }}
          />
          <Tab
            icon={<CodeIcon />}
            label="Code"
            iconPosition="start"
            sx={{ minHeight: 48 }}
          />
        </Tabs>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          {/* Device Type Selector */}
          {viewMode === 'preview' && (
            <>
              <Box sx={{ display: 'flex', gap: 0.5 }}>
                {(['mobile', 'tablet', 'desktop'] as DeviceType[]).map((device) => (
                  <Tooltip key={device} title={`${device} view`}>
                    <IconButton
                      size="small"
                      onClick={() => setDeviceType(device)}
                      color={deviceType === device ? 'primary' : 'default'}
                      sx={{
                        backgroundColor: deviceType === device ? 'action.selected' : 'transparent',
                      }}
                    >
                      {getDeviceIcon(device)}
                    </IconButton>
                  </Tooltip>
                ))}
              </Box>
              
              <Divider orientation="vertical" flexItem sx={{ mx: 1 }} />
            </>
          )}

          {/* Action Buttons */}
          <Tooltip title="Refresh preview">
            <IconButton size="small" onClick={handleRefresh}>
              <RefreshIcon />
            </IconButton>
          </Tooltip>
          
          <Tooltip title="Fullscreen (coming soon)">
            <IconButton size="small" disabled>
              <FullscreenIcon />
            </IconButton>
          </Tooltip>
        </Box>
      </Box>

      {/* Content Area */}
      <Box sx={{ flex: 1, overflow: 'hidden', position: 'relative' }}>
        <TabPanel value={viewMode === 'preview' ? 0 : 1} index={0}>
          <Box
            sx={{
              height: '100%',
              backgroundColor: theme.palette.background.default,
              overflow: 'hidden',
            }}
          >
            <Box sx={getDeviceContainerStyle()}>
              {isLoading ? (
                <Box
                  sx={{
                    height: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Typography variant="body1" color="text.secondary">
                    🤖 AI is generating your component...
                  </Typography>
                </Box>
              ) : children || (code && code.trim() !== '') ? (
                <Box key={refreshKey}>
                  {children || (
                    <DynamicComponentRenderer
                      code={code || ''}
                      onError={(error) => {
                        console.error('Component render error:', error)
                      }}
                      onSuccess={() => {
                        console.log('Component rendered successfully')
                      }}
                    />
                  )}
                </Box>
              ) : (
                <EmptyState />
              )}
            </Box>
          </Box>
        </TabPanel>

        <TabPanel value={viewMode === 'preview' ? 0 : 1} index={1}>
          <Box
            sx={{
              height: '100%',
              backgroundColor: theme.palette.mode === 'dark' ? '#1e1e1e' : '#ffffff',
              overflow: 'hidden',
            }}
          >
            {code && code.trim() !== '' ? (
              <VSCodeEditor 
                generatedCode={code} 
                componentName={extractComponentName(code) || "GeneratedComponent"} 
              />
            ) : (
              <Box
                sx={{
                  height: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: theme.palette.text.secondary,
                  textAlign: 'center',
                }}
              >
                <Box>
                  <Box sx={{ fontSize: '4rem', mb: 2, opacity: 0.5 }}>💻</Box>
                  <Typography variant="h6" gutterBottom>
                    No Code Yet
                  </Typography>
                  <Typography variant="body2">
                    Start chatting with the AI agent to see the generated code here
                  </Typography>
                </Box>
              </Box>
            )}
          </Box>
        </TabPanel>
      </Box>
    </Paper>
  )
}
