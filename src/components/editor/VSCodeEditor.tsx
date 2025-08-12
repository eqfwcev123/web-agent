'use client';

import React, { useState, useEffect } from 'react';
import { Box, useTheme, Tab, Tabs, IconButton, Typography } from '@mui/material';
import { Close as CloseIcon } from '@mui/icons-material';
import { Editor } from '@monaco-editor/react';
import { Panel, PanelGroup, PanelResizeHandle } from 'react-resizable-panels';
import { FileExplorer } from './FileExplorer';

interface FileNode {
    name: string;
    type: 'file' | 'folder';
    children?: FileNode[];
    content?: string;
    language?: string;
}

interface OpenFile {
    name: string;
    content: string;
    language: string;
    modified?: boolean;
}

interface VSCodeEditorProps {
    generatedCode: string;
    componentName?: string;
}

const generateFileStructure = (code: string, componentName = 'GeneratedComponent'): FileNode[] => {
    // Parse the generated code and create a realistic file structure
    const hasTypeScript = code.includes('interface') || code.includes('type ');

    const mainFileExtension = hasTypeScript ? '.tsx' : '.jsx';
    const mainFileName = `${componentName}${mainFileExtension}`;

    const structure: FileNode[] = [
        {
            name: 'src',
            type: 'folder',
            children: [
                {
                    name: 'components',
                    type: 'folder',
                    children: [
                        {
                            name: mainFileName,
                            type: 'file',
                            content: code,
                            language: hasTypeScript ? 'typescript' : 'javascript',
                        },
                    ],
                },
                {
                    name: 'styles',
                    type: 'folder',
                    children: [
                        {
                            name: `${componentName}.module.css`,
                            type: 'file',
                            content: `/* Styles for ${componentName} */\n\n.container {\n  /* Add your styles here */\n}`,
                            language: 'css',
                        },
                    ],
                },
                {
                    name: 'types',
                    type: 'folder',
                    children: [
                        {
                            name: 'index.ts',
                            type: 'file',
                            content: `// Type definitions\n\nexport interface ComponentProps {\n  // Define your props here\n}`,
                            language: 'typescript',
                        },
                    ],
                },
            ],
        },
        {
            name: 'package.json',
            type: 'file',
            content: JSON.stringify({
                name: componentName.toLowerCase(),
                version: '1.0.0',
                main: `src/components/${mainFileName}`,
                dependencies: {
                    react: '^18.0.0',
                    '@mui/material': '^5.0.0',
                },
            }, null, 2),
            language: 'json',
        },
        {
            name: 'README.md',
            type: 'file',
            content: `# ${componentName}\n\nGenerated React component with Material-UI.\n\n## Usage\n\n\`\`\`jsx\nimport ${componentName} from './src/components/${mainFileName}';\n\nfunction App() {\n  return <${componentName} />;\n}\n\`\`\``,
            language: 'markdown',
        },
    ];

    return structure;
};

export const VSCodeEditor: React.FC<VSCodeEditorProps> = ({
    generatedCode,
    componentName = 'GeneratedComponent'
}) => {
    const theme = useTheme();
    const [files] = useState<FileNode[]>(() => generateFileStructure(generatedCode, componentName));
    const [openFiles, setOpenFiles] = useState<OpenFile[]>([]);
    const [activeFile, setActiveFile] = useState<string | null>(null);
    const [selectedFile, setSelectedFile] = useState<string | null>(null);

    // Open the main component file by default
    useEffect(() => {
        const mainFile = files[0]?.children?.[0]?.children?.[0];
        if (mainFile && mainFile.content) {
            const openFile: OpenFile = {
                name: mainFile.name,
                content: mainFile.content,
                language: mainFile.language || 'javascript',
            };
            setOpenFiles([openFile]);
            setActiveFile(mainFile.name);
            setSelectedFile(mainFile.name);
        }
    }, [files]);

    const handleFileSelect = (file: FileNode) => {
        if (file.type === 'file' && file.content !== undefined) {
            setSelectedFile(file.name);

            // Check if file is already open
            const existingFile = openFiles.find(f => f.name === file.name);
            if (!existingFile) {
                const newFile: OpenFile = {
                    name: file.name,
                    content: file.content,
                    language: file.language || getLanguageFromFileName(file.name),
                };
                setOpenFiles(prev => [...prev, newFile]);
            }
            setActiveFile(file.name);
        }
    };

    const handleCloseFile = (fileName: string) => {
        setOpenFiles(prev => prev.filter(f => f.name !== fileName));
        if (activeFile === fileName) {
            const remainingFiles = openFiles.filter(f => f.name !== fileName);
            setActiveFile(remainingFiles.length > 0 ? remainingFiles[0].name : null);
        }
    };

    const handleCodeChange = (value: string | undefined) => {
        if (value !== undefined && activeFile) {
            setOpenFiles(prev =>
                prev.map(file =>
                    file.name === activeFile
                        ? { ...file, content: value, modified: true }
                        : file
                )
            );
        }
    };

    const getLanguageFromFileName = (fileName: string): string => {
        const extension = fileName.split('.').pop()?.toLowerCase();
        switch (extension) {
            case 'js':
            case 'jsx':
                return 'javascript';
            case 'ts':
            case 'tsx':
                return 'typescript';
            case 'css':
                return 'css';
            case 'html':
                return 'html';
            case 'json':
                return 'json';
            case 'md':
                return 'markdown';
            default:
                return 'plaintext';
        }
    };

    const activeFileContent = openFiles.find(f => f.name === activeFile);

    return (
        <Box
            sx={{
                height: '100%',
                width: '100%',
                backgroundColor: theme.palette.mode === 'dark' ? '#1e1e1e' : '#ffffff',
                display: 'flex',
                flexDirection: 'column',
            }}
        >
            <PanelGroup direction="horizontal">
                {/* File Explorer */}
                <Panel defaultSize={25} minSize={20} maxSize={40}>
                    <FileExplorer
                        files={files}
                        onFileSelect={handleFileSelect}
                        selectedFile={selectedFile || undefined}
                    />
                </Panel>

                <PanelResizeHandle
                    style={{
                        width: '4px',
                        backgroundColor: theme.palette.divider,
                        cursor: 'col-resize',
                    }}
                />

                {/* Editor Area */}
                <Panel defaultSize={75}>
                    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                        {/* Tab Bar */}
                        {openFiles.length > 0 && (
                            <Box
                                sx={{
                                    backgroundColor: theme.palette.background.default,
                                    borderBottom: `1px solid ${theme.palette.divider}`,
                                    minHeight: 40,
                                    display: 'flex',
                                    alignItems: 'center',
                                }}
                            >
                                <Tabs
                                    value={activeFile}
                                    onChange={(_, newValue) => setActiveFile(newValue)}
                                    variant="scrollable"
                                    scrollButtons="auto"
                                    sx={{
                                        minHeight: 40,
                                        '& .MuiTab-root': {
                                            minHeight: 40,
                                            fontSize: '0.85rem',
                                            textTransform: 'none',
                                            minWidth: 'auto',
                                            padding: '8px 12px',
                                        },
                                    }}
                                >
                                    {openFiles.map((file) => (
                                        <Tab
                                            key={file.name}
                                            value={file.name}
                                            label={
                                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                                    <Typography variant="body2" sx={{ fontSize: '0.85rem' }}>
                                                        {file.name}
                                                        {file.modified && '*'}
                                                    </Typography>
                                                    <IconButton
                                                        size="small"
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            handleCloseFile(file.name);
                                                        }}
                                                        sx={{
                                                            p: 0.25,
                                                            ml: 0.5,
                                                            '&:hover': { backgroundColor: theme.palette.action.hover },
                                                        }}
                                                    >
                                                        <CloseIcon sx={{ fontSize: 14 }} />
                                                    </IconButton>
                                                </Box>
                                            }
                                        />
                                    ))}
                                </Tabs>
                            </Box>
                        )}

                        {/* Editor */}
                        <Box sx={{ flex: 1 }}>
                            {activeFileContent ? (
                                <Editor
                                    value={activeFileContent.content}
                                    language={activeFileContent.language}
                                    onChange={handleCodeChange}
                                    theme={theme.palette.mode === 'dark' ? 'vs-dark' : 'light'}
                                    options={{
                                        minimap: { enabled: true },
                                        fontSize: 14,
                                        lineNumbers: 'on',
                                        wordWrap: 'on',
                                        automaticLayout: true,
                                        scrollBeyondLastLine: false,
                                        tabSize: 2,
                                        insertSpaces: true,
                                    }}
                                />
                            ) : (
                                <Box
                                    sx={{
                                        height: '100%',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        color: theme.palette.text.secondary,
                                    }}
                                >
                                    <Typography variant="h6">Select a file to edit</Typography>
                                </Box>
                            )}
                        </Box>
                    </Box>
                </Panel>
            </PanelGroup>
        </Box>
    );
};
