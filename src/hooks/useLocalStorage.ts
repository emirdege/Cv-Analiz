'use client';

import { useState, useEffect, useCallback } from 'react';
import { EditableCV } from '@/types/cv-editor';

const STORAGE_KEYS = {
  EDITABLE_CV: 'cv-editor-state',
  SELECTED_TEMPLATE: 'cv-editor-template',
  USER_PHOTO: 'cv-editor-photo',
};

const STORAGE_VERSION = 1;
const MAX_STORAGE_SIZE = 4 * 1024 * 1024; // 4MB warning threshold

interface StoredData<T> {
  version: number;
  timestamp: string;
  data: T;
}

function isStorageAvailable(): boolean {
  try {
    const test = '__storage_test__';
    localStorage.setItem(test, test);
    localStorage.removeItem(test);
    return true;
  } catch {
    return false;
  }
}

function getStorageSize(): number {
  let total = 0;
  for (const key in localStorage) {
    if (Object.prototype.hasOwnProperty.call(localStorage, key)) {
      total += localStorage.getItem(key)?.length || 0;
    }
  }
  return total * 2; // UTF-16 uses 2 bytes per character
}

export function useLocalStorage<T>(
  key: string,
  initialValue: T
): [T, (value: T | ((prev: T) => T)) => void, () => void] {
  const [storedValue, setStoredValue] = useState<T>(initialValue);
  const [isInitialized, setIsInitialized] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    if (!isStorageAvailable()) {
      setIsInitialized(true);
      return;
    }

    try {
      const item = localStorage.getItem(key);
      if (item) {
        const parsed: StoredData<T> = JSON.parse(item);
        if (parsed.version === STORAGE_VERSION) {
          setStoredValue(parsed.data);
        }
      }
    } catch (error) {
      console.error(`Error loading ${key} from localStorage:`, error);
    }
    setIsInitialized(true);
  }, [key]);

  // Save to localStorage
  const setValue = useCallback(
    (value: T | ((prev: T) => T)) => {
      try {
        const valueToStore = value instanceof Function ? value(storedValue) : value;
        setStoredValue(valueToStore);

        if (isStorageAvailable()) {
          const dataToStore: StoredData<T> = {
            version: STORAGE_VERSION,
            timestamp: new Date().toISOString(),
            data: valueToStore,
          };

          const serialized = JSON.stringify(dataToStore);

          // Check storage size before saving
          const currentSize = getStorageSize();
          if (currentSize + serialized.length * 2 > MAX_STORAGE_SIZE) {
            console.warn('localStorage approaching size limit');
          }

          localStorage.setItem(key, serialized);
        }
      } catch (error) {
        console.error(`Error saving ${key} to localStorage:`, error);
      }
    },
    [key, storedValue]
  );

  // Remove from localStorage
  const removeValue = useCallback(() => {
    try {
      setStoredValue(initialValue);
      if (isStorageAvailable()) {
        localStorage.removeItem(key);
      }
    } catch (error) {
      console.error(`Error removing ${key} from localStorage:`, error);
    }
  }, [key, initialValue]);

  return [storedValue, setValue, removeValue];
}

// Specialized hook for CV editor state
export function useEditorStorage() {
  const [savedCV, setSavedCV, clearSavedCV] = useLocalStorage<EditableCV | null>(
    STORAGE_KEYS.EDITABLE_CV,
    null
  );

  const [savedTemplate, setSavedTemplate, clearSavedTemplate] = useLocalStorage<string>(
    STORAGE_KEYS.SELECTED_TEMPLATE,
    'professional'
  );

  const [savedPhoto, setSavedPhoto, clearSavedPhoto] = useLocalStorage<string | null>(
    STORAGE_KEYS.USER_PHOTO,
    null
  );

  const saveEditorState = useCallback(
    (editableCV: EditableCV) => {
      // Save photo separately to handle size
      if (editableCV.userPhoto) {
        setSavedPhoto(editableCV.userPhoto.croppedDataUrl);
      }

      // Save CV without photo data URL (to reduce size)
      const cvToSave: EditableCV = {
        ...editableCV,
        userPhoto: editableCV.userPhoto
          ? { ...editableCV.userPhoto, originalDataUrl: '', croppedDataUrl: '' }
          : null,
      };
      setSavedCV(cvToSave);
      setSavedTemplate(editableCV.selectedTemplateId);
    },
    [setSavedCV, setSavedPhoto, setSavedTemplate]
  );

  const loadEditorState = useCallback((): EditableCV | null => {
    if (!savedCV) return null;

    // Restore photo data URL
    if (savedCV.userPhoto && savedPhoto) {
      return {
        ...savedCV,
        userPhoto: {
          ...savedCV.userPhoto,
          croppedDataUrl: savedPhoto,
          originalDataUrl: savedPhoto,
        },
      };
    }

    return savedCV;
  }, [savedCV, savedPhoto]);

  const clearEditorState = useCallback(() => {
    clearSavedCV();
    clearSavedTemplate();
    clearSavedPhoto();
  }, [clearSavedCV, clearSavedTemplate, clearSavedPhoto]);

  const hasSavedState = savedCV !== null;

  return {
    savedTemplate,
    hasSavedState,
    saveEditorState,
    loadEditorState,
    clearEditorState,
  };
}

// Debounced auto-save hook
export function useAutoSave(
  editableCV: EditableCV | null,
  saveFunction: (cv: EditableCV) => void,
  debounceMs: number = 500
) {
  useEffect(() => {
    if (!editableCV || !editableCV.isDirty) return;

    const timeoutId = setTimeout(() => {
      saveFunction(editableCV);
    }, debounceMs);

    return () => clearTimeout(timeoutId);
  }, [editableCV, saveFunction, debounceMs]);
}
