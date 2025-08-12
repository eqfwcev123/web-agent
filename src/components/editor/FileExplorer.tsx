'use client';

import React, { useState } from 'react';
import {
    Box,
    Typography,
    List,
    ListItem,
    ListItemIcon,
    ListItemText,
    Collapse,
    useTheme,
} from '@mui/material';
import {
    Folder,
    FolderOpen,
    InsertDriveFile,
    ExpandMore,
    ChevronRight,
    Code,
} from '@mui/icons-material';

interface FileNode {
    name: string;
    type: 'file' | 'folder';
    children?: FileNode[];
    content?: string;
    language?: string;
}

interface FileExplorerProps {
    files: FileNode[];
    onFileSelect: (file: FileNode) => void;
    selectedFile?: string;
}

const getFileIcon = (fileName: string) => {
    const extension = fileName.split('.').pop()?.toLowerCase();
    switch (extension) {
        case 'js':
        case 'jsx':
            return <Code sx={{ color: '#f7df1e' }} />;
        case 'ts':
        case 'tsx':
            return <Code sx={{ color: '#3178c6' }} />;
        case 'css':
            return <Code sx={{ color: '#1572b6' }} />;
        case 'html':
            return <Code sx={{ color: '#e34f26' }} />;
        case 'json':
            return <Code sx={{ color: '#000000' }} />;
        default:
            return <InsertDriveFile sx={{ color: '#6b7280' }} />;
    }
};

const FileTreeItem: React.FC<{
    node: FileNode;
    level: number;
    onFileSelect: (file: FileNode) => void;
    selectedFile?: string;
}> = ({ node, level, onFileSelect, selectedFile }) => {
    const [expanded, setExpanded] = useState(true);
    const theme = useTheme();

    const handleClick = () => {
        if (node.type === 'file') {
            onFileSelect(node);
        } else {
            setExpanded(!expanded);
        }
    };

    const isSelected = selectedFile === node.name;

    return (
        <>
            <ListItem
                component="div"
                onClick={handleClick}
                sx={{
                    pl: level * 2 + 1,
                    py: 0.5,
                    minHeight: 28,
                    backgroundColor: isSelected ? theme.palette.action.selected : 'transparent',
                    '&:hover': {
                        backgroundColor: theme.palette.action.hover,
                    },
                    cursor: 'pointer',
                }}
            >
                <ListItemIcon sx={{ minWidth: 24, mr: 0.5 }}>
                    {node.type === 'folder' ? (
                        expanded ? (
                            <ExpandMore sx={{ fontSize: 16 }} />
                        ) : (
                            <ChevronRight sx={{ fontSize: 16 }} />
                        )
                    ) : null}
                </ListItemIcon>
                <ListItemIcon sx={{ minWidth: 20, mr: 1 }}>
                    {node.type === 'folder' ? (
                        expanded ? (
                            <FolderOpen sx={{ fontSize: 16, color: theme.palette.primary.main }} />
                        ) : (
                            <Folder sx={{ fontSize: 16, color: theme.palette.primary.main }} />
                        )
                    ) : (
                        getFileIcon(node.name)
                    )}
                </ListItemIcon>
                <ListItemText
                    primary={node.name}
                    primaryTypographyProps={{
                        variant: 'body2',
                        sx: { fontSize: '0.85rem' },
                    }}
                />
            </ListItem>
            {node.type === 'folder' && node.children && (
                <Collapse in={expanded} timeout="auto" unmountOnExit>
                    {node.children.map((child, index) => (
                        <FileTreeItem
                            key={`${child.name}-${index}`}
                            node={child}
                            level={level + 1}
                            onFileSelect={onFileSelect}
                            selectedFile={selectedFile}
                        />
                    ))}
                </Collapse>
            )}
        </>
    );
};

export const FileExplorer: React.FC<FileExplorerProps> = ({
    files,
    onFileSelect,
    selectedFile,
}) => {
    const theme = useTheme();

    return (
        <Box
            sx={{
                width: '100%',
                height: '100%',
                backgroundColor: theme.palette.background.paper,
                borderRight: `1px solid ${theme.palette.divider}`,
                overflow: 'auto',
            }}
        >
            <Box
                sx={{
                    p: 1,
                    borderBottom: `1px solid ${theme.palette.divider}`,
                    backgroundColor: theme.palette.background.default,
                }}
            >
                <Typography variant="subtitle2" sx={{ fontWeight: 600, fontSize: '0.8rem' }}>
                    EXPLORER
                </Typography>
            </Box>
            <List dense sx={{ p: 0 }}>
                {files.map((file, index) => (
                    <FileTreeItem
                        key={`${file.name}-${index}`}
                        node={file}
                        level={0}
                        onFileSelect={onFileSelect}
                        selectedFile={selectedFile}
                    />
                ))}
            </List>
        </Box>
    );
};
