// FIX: Add React import to resolve 'Cannot find namespace React' error.
import React from 'react';

export enum ToolType {
  ChangeClothes = 'CHANGE_CLOTHES',
  HugYoungerSelf = 'HUG_YOYoungerSelf',
  CountryFlag = 'COUNTRY_FLAG',
  TryHijab = 'TRY_HIJAB',
}

export interface Tool {
  id: ToolType;
  titleKey: string; // Corresponds to a key in the locale file
  descriptionKey: string;
  imageUrl: string;
  prompt: string;
  labels: {
    image1Key: string;
    image2Key: string;
  };
}

export interface ImagePart {
    inlineData: {
        data: string;
        mimeType: string;
    };
}

export interface Draft {
    toolId: ToolType;
    image1DataUrl: string | null;
    image2DataUrl: string | null;
    history: string[];
    historyIndex: number;
    resolution: string;
    style: string;
    aspectRatio: string;
}

export interface SavedProject extends Draft {
    id: number; // Using timestamp as ID
    name: string;
    thumbnailDataUrl: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}