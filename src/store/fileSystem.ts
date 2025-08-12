"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface ComponentFile {
  id: string;
  name: string;
  code: string;
  language: "jsx" | "tsx";
  lastModified: Date;
  isActive: boolean;
}

export interface FileSystemState {
  files: ComponentFile[];
  activeFileId: string | null;

  // Actions
  createFile: (name: string, code: string, language: "jsx" | "tsx") => string;
  updateFile: (id: string, code: string) => void;
  deleteFile: (id: string) => void;
  setActiveFile: (id: string) => void;
  getActiveFile: () => ComponentFile | null;
  getAllFiles: () => ComponentFile[];
}

export const useFileSystem = create<FileSystemState>()(
  persist(
    (set, get) => ({
      files: [],
      activeFileId: null,

      createFile: (
        name: string,
        code: string,
        language: "jsx" | "tsx" = "tsx"
      ) => {
        const id = `file_${Date.now()}_${Math.random()
          .toString(36)
          .substr(2, 9)}`;
        const newFile: ComponentFile = {
          id,
          name,
          code,
          language,
          lastModified: new Date(),
          isActive: false,
        };

        set((state) => ({
          files: [...state.files, newFile],
          activeFileId: id,
        }));

        return id;
      },

      updateFile: (id: string, code: string) => {
        set((state) => ({
          files: state.files.map((file) =>
            file.id === id ? { ...file, code, lastModified: new Date() } : file
          ),
        }));
      },

      deleteFile: (id: string) => {
        set((state) => {
          const newFiles = state.files.filter((file) => file.id !== id);
          const newActiveFileId =
            state.activeFileId === id
              ? newFiles.length > 0
                ? newFiles[0].id
                : null
              : state.activeFileId;

          return {
            files: newFiles,
            activeFileId: newActiveFileId,
          };
        });
      },

      setActiveFile: (id: string) => {
        set({ activeFileId: id });
      },

      getActiveFile: () => {
        const state = get();
        return (
          state.files.find((file) => file.id === state.activeFileId) || null
        );
      },

      getAllFiles: () => {
        return get().files;
      },
    }),
    {
      name: "ui-builder-filesystem",
      version: 1,
    }
  )
);
