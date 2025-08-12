'use client';

import React, { useState } from 'react';
import {
  Box,
  Paper,
  Drawer,
  useTheme,
  useMediaQuery,
  Fab,
  Zoom,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
} from '@mui/material';
import {
  Chat as ChatIcon,
} from '@mui/icons-material';
import { ChatPanel } from '@/components/chat/ChatPanel';
import { UIPreviewPanel } from '@/components/layout/UIPreviewPanel';
import { AppHeader } from '@/components/layout/AppHeader';
import { ChatMessage } from '@/types';

export function MainLayout() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('lg'));
  
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      content: `Welcome to AI UI Agent! 🎨

I'm here to help you create beautiful user interfaces using Material Design 3 principles. Just describe what you want to build and I'll generate the code and preview for you.

Try asking me to create:
• A modern login form with Material Design
• A dashboard with analytics cards
• A responsive navigation bar
• A beautiful pricing table
• Any other UI component you need!

What would you like to build today?`,
      role: 'assistant',
      timestamp: new Date(),
    }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(!isMobile);
  const [generatedCode, setGeneratedCode] = useState<string>('');
  const [previewComponent, setPreviewComponent] = useState<React.ReactNode>(null);
  const [pendingImage, setPendingImage] = useState<{ file: File; dataUrl: string } | null>(null);

  const handleSendMessage = async (content: string, image?: { file: File; dataUrl: string }) => {
    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      content,
      role: 'user',
      timestamp: new Date(),
      imageFile: image?.file, // Add image file to the message
    };

    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);

    // Simulate AI response with enhanced logic for image processing
    setTimeout(() => {
      const lowerContent = content.toLowerCase();
      let responseMessage = '';
      
      if (image?.file) {
        responseMessage = `Perfect! I've analyzed your reference image and created a custom Material Design 3 component based on it.

🖼️ **Image Analysis Complete**
✅ Extracted design patterns and visual elements
✅ Applied Material Design 3 principles and color system
✅ Created responsive and accessible implementation
✅ Optimized for both light and dark themes
✅ Added proper interaction states and motion

The component follows your visual reference while maintaining Material Design consistency!`;
      } else if (lowerContent.includes('login') || lowerContent.includes('form')) {
        responseMessage = `Perfect! I've created a modern Material Design 3 login form for you with:

✅ Clean, accessible form layout following MD3 guidelines
✅ Proper input validation styling with outlined text fields
✅ Responsive design with adaptive breakpoints
✅ Material Design color system and typography
✅ Elevation and state management
✅ Dark mode support

The form follows Material Design 3 principles for better user experience!`;
      } else if (lowerContent.includes('dashboard') || lowerContent.includes('stats')) {
        responseMessage = `Excellent! I've created a comprehensive Material Design dashboard featuring:

📊 Statistics cards with proper elevation and spacing
📈 Color-coded metrics using MD3 color system
🎨 Surface containers and proper typography hierarchy
📱 Responsive grid layout with adaptive design
✨ Motion and interaction states
🌗 Automatic dark/light theme support

Your dashboard follows Material Design 3 guidelines for optimal usability!`;
      } else {
        responseMessage = `Great idea! I've generated a custom Material Design 3 component based on your request: "${content}".

🎯 Built with Material Design 3 principles
🔧 Fully accessible and inclusive design
📱 Responsive and adaptive layout
🌟 Modern interaction patterns
🎨 Consistent with MD3 design tokens

The component is now available in the preview panel with proper theming and motion!`;
      }

      const aiMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        content: responseMessage,
        role: 'assistant',
        timestamp: new Date(),
      };

      // Generate sample code based on the request
      const sampleCode = generateSampleCode(content, image?.file);
      setGeneratedCode(sampleCode);
      
      // Generate sample component
      const sampleComponent = generateSampleComponent(content, image?.file);
      setPreviewComponent(sampleComponent);

      setMessages(prev => [...prev, aiMessage]);
      setIsLoading(false);
    }, 1500);
  };

  const generateSampleCode = (request: string, imageFile?: File): string => {
    const lowerRequest = request.toLowerCase();
    
    if (imageFile) {
      return `// Image-Based Material Design 3 Component
import React from 'react';
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
  Box,
  Chip,
} from '@mui/material';

export function ImageBasedComponent() {
  return (
    <Card 
      sx={{ 
        maxWidth: 600, 
        mx: 'auto',
        elevation: 4,
        borderRadius: 3,
      }}
    >
      <CardMedia
        component="img"
        height="200"
        image="/api/placeholder/600/200"
        alt="Reference design"
        sx={{ objectFit: 'cover' }}
      />
      <CardContent sx={{ p: 3 }}>
        <Box sx={{ mb: 2 }}>
          <Chip 
            label="AI Generated" 
            color="primary" 
            size="small" 
            sx={{ mb: 2 }}
          />
        </Box>
        
        <Typography 
          variant="h5" 
          component="h2"
          sx={{ 
            mb: 2,
            fontWeight: 600,
          }}
        >
          Design Based on Your Image
        </Typography>
        
        <Typography 
          variant="body1" 
          sx={{ 
            mb: 3,
            color: 'text.secondary',
            lineHeight: 1.6,
          }}
        >
          This component was generated by analyzing your reference image 
          and applying Material Design 3 principles including proper 
          typography, spacing, colors, and interaction patterns.
        </Typography>
        
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Button 
            variant="contained" 
            size="large"
          >
            Primary Action
          </Button>
          <Button 
            variant="outlined" 
            size="large"
          >
            Secondary
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
}`;
    }
    
    if (lowerRequest.includes('login') || lowerRequest.includes('form')) {
      return `// Material Design 3 Login Form Component
import React, { useState } from 'react';
import {
  Card,
  CardContent,
  TextField,
  Button,
  Typography,
  Box,
} from '@mui/material';

export function MaterialLoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <Card 
      sx={{ 
        maxWidth: 400, 
        mx: 'auto',
        elevation: 3,
        borderRadius: 3,
      }}
    >
      <CardContent sx={{ p: 4 }}>
        <Typography 
          variant="h4" 
          component="h1" 
          sx={{ 
            mb: 3,
            fontWeight: 600,
          }}
        >
          Sign In
        </Typography>
        
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          <TextField
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            variant="outlined"
            fullWidth
          />
          
          <TextField
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            variant="outlined"
            fullWidth
          />
          
          <Button 
            variant="contained" 
            size="large"
            fullWidth
          >
            Sign In
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
}`;
    } else {
      return `// Custom Material Design 3 Component
import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  Button,
} from '@mui/material';

export function CustomMaterialComponent() {
  return (
    <Card 
      sx={{ 
        maxWidth: 400, 
        mx: 'auto',
        borderRadius: 3,
        elevation: 2,
      }}
    >
      <CardContent sx={{ p: 4 }}>
        <Typography 
          variant="h5" 
          component="h2"
          sx={{ 
            mb: 2,
            fontWeight: 600,
          }}
        >
          Custom Component
        </Typography>
        
        <Typography 
          variant="body1" 
          sx={{ 
            mb: 3,
            color: 'text.secondary',
          }}
        >
          Generated based on: "${request}"
        </Typography>
        
        <Button variant="contained">
          Try Interaction
        </Button>
      </CardContent>
    </Card>
  );
}`;
    }
  };

  const generateSampleComponent = (request: string, imageFile?: File): React.ReactNode => {
    const lowerRequest = request.toLowerCase();
    
    if (imageFile) {
      return (
        <Card sx={{ maxWidth: 600, mx: 'auto', borderRadius: 3, elevation: 4 }}>
          <Box
            sx={{
              height: 200,
              backgroundColor: 'primary.light',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'primary.contrastText',
            }}
          >
            <Typography variant="h6">Image-Based Design Preview</Typography>
          </Box>
          <CardContent sx={{ p: 3 }}>
            <Box sx={{ mb: 2 }}>
              <Typography variant="caption" color="primary" sx={{ fontWeight: 600 }}>
                ✨ AI GENERATED FROM YOUR IMAGE
              </Typography>
            </Box>
            <Typography variant="h5" component="h2" sx={{ mb: 2, fontWeight: 600 }}>
              Custom Component
            </Typography>
            <Typography variant="body1" sx={{ mb: 3, color: 'text.secondary', lineHeight: 1.6 }}>
              This component was created by analyzing your uploaded image and applying 
              Material Design 3 principles. The AI extracted visual patterns, colors, 
              and layout elements to create this modern, accessible interface.
            </Typography>
            <Box sx={{ display: 'flex', gap: 2 }}>
              <Button variant="contained" size="large">
                Primary Action
              </Button>
              <Button variant="outlined" size="large">
                Secondary
              </Button>
            </Box>
          </CardContent>
        </Card>
      );
    }
    
    if (lowerRequest.includes('login') || lowerRequest.includes('form')) {
      return (
        <Card sx={{ maxWidth: 400, mx: 'auto', borderRadius: 3, elevation: 3 }}>
          <CardContent sx={{ p: 4 }}>
            <Typography variant="h4" component="h1" sx={{ mb: 3, fontWeight: 600 }}>
              Sign In
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
              <TextField
                label="Email"
                type="email"
                variant="outlined"
                fullWidth
                placeholder="Enter your email"
              />
              <TextField
                label="Password"
                type="password"
                variant="outlined"
                fullWidth
                placeholder="Enter your password"
              />
              <Button variant="contained" size="large" fullWidth>
                Sign In
              </Button>
              <Box sx={{ textAlign: 'center' }}>
                <Button variant="text" size="small">
                  Forgot password?
                </Button>
              </Box>
            </Box>
          </CardContent>
        </Card>
      );
    } else {
      return (
        <Card sx={{ maxWidth: 400, mx: 'auto', borderRadius: 3, elevation: 2 }}>
          <CardContent sx={{ p: 4 }}>
            <Typography variant="h5" component="h2" sx={{ mb: 2, fontWeight: 600 }}>
              Custom Component
            </Typography>
            <Typography variant="body1" sx={{ mb: 3, color: 'text.secondary' }}>
              Generated based on: &quot;{request}&quot;
            </Typography>
            <Typography variant="body2" sx={{ mb: 3, color: 'text.secondary' }}>
              This component follows Material Design 3 principles including 
              proper typography, spacing, colors, and interaction states.
            </Typography>
            <Button variant="contained">
              Try Interaction
            </Button>
          </CardContent>
        </Card>
      );
    }
  };

  const chatDrawerWidth = 400;

  return (
    <Box sx={{ 
      display: 'flex', 
      flexDirection: 'column', 
      height: '100vh',
      backgroundColor: theme.palette.background.default,
    }}>
      {/* App Header */}
      <AppHeader />
      
      <Box sx={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
        {/* Desktop Chat Panel */}
        {!isMobile && (
          <Paper
            sx={{
              width: chatDrawerWidth,
              flexShrink: 0,
              backgroundColor: theme.palette.surface.main,
              borderRight: `1px solid ${theme.palette.outline.variant}`,
              borderRadius: 0,
            }}
          >
            <ChatPanel
              messages={messages}
              onSendMessage={handleSendMessage}
              isLoading={isLoading}
              onImageDrop={(file, dataUrl) => {
                setPendingImage({ file, dataUrl });
              }}
              externalImage={pendingImage}
              onExternalImageProcessed={() => {
                setPendingImage(null);
              }}
            />
          </Paper>
        )}

        {/* Mobile Chat Drawer */}
        <Drawer
          variant="temporary"
          anchor="left"
          open={isMobile && isChatOpen}
          onClose={() => setIsChatOpen(false)}
          ModalProps={{
            keepMounted: true,
          }}
          sx={{
            display: { xs: 'block', lg: 'none' },
            '& .MuiDrawer-paper': {
              width: chatDrawerWidth,
              backgroundColor: theme.palette.surface.main,
            },
          }}
        >
          <ChatPanel
            messages={messages}
            onSendMessage={handleSendMessage}
            isLoading={isLoading}
            onImageDrop={(file, dataUrl) => {
              setPendingImage({ file, dataUrl });
            }}
            externalImage={pendingImage}
            onExternalImageProcessed={() => {
              setPendingImage(null);
            }}
          />
        </Drawer>

        {/* UI Preview Panel */}
        <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
          <Paper
            sx={{
              flex: 1,
              backgroundColor: theme.palette.surface.main,
              borderRadius: 0,
              overflow: 'hidden',
            }}
          >
            <UIPreviewPanel 
              code={generatedCode} 
              isLoading={isLoading}
            >
              {previewComponent}
            </UIPreviewPanel>
          </Paper>
        </Box>
      </Box>

      {/* Mobile Chat FAB */}
      {isMobile && (
        <Zoom in={!isChatOpen}>
          <Fab
            color="primary"
            sx={{
              position: 'fixed',
              bottom: 24,
              right: 24,
            }}
            onClick={() => setIsChatOpen(true)}
          >
            <ChatIcon />
          </Fab>
        </Zoom>
      )}
    </Box>
  );
}