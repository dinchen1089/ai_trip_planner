
import { create } from 'zustand';
import { database } from '../db';
import { Q } from '@nozbe/watermelondb';
import SettingsModel from '../db/SettingsModal';

export const DEFAULT_MODELS = [
  "gpt-5.1",
  "gpt-5.1-mini",
  "gpt-5.1-nano",       // ultra-small, fast, cheapest
  "gpt-4.1",
  "gpt-4.1-mini",
  "gpt-4.1-nano",       // nano version
  "gpt-4o-mini",        // omni mini
  "gpt-4o-nano",        // omni nano
];

const default_model = "gpt-4.1-nano"; 

interface SettingsState {
  apiKey: string | null;
  selectedModel: string;
  customModels: string[];
  isLoading: boolean;
  
  // Actions
  loadSettings: () => Promise<void>;
  setApiKey: (key: string) => Promise<void>;
  deleteApiKey: () => Promise<void>;
  setSelectedModel: (model: string) => Promise<void>;
  addCustomModel: (model: string) => Promise<void>;
} 

export const useSettingsStore = create<SettingsState>((set, get) => ({
  apiKey: null,
  selectedModel: default_model,
  customModels: [],
  isLoading: false,

  loadSettings: async () => {
    set({ isLoading: true });
    try {
      // 1. Lazy access to collection avoids "null" errors during app startup
      const collection = database.get<SettingsModel>('settings');
      
      const settings = await collection.query().fetch();
      
      const apiKeyRecord = settings.find(s => s.key === 'api_key');
      const modelRecord = settings.find(s => s.key === 'selected_model');
      const customModelsRecord = settings.find(s => s.key === 'custom_models');

      set({
        apiKey: apiKeyRecord ? apiKeyRecord.value : null,
        selectedModel: modelRecord ? modelRecord.value : default_model,
        customModels: customModelsRecord ? JSON.parse(customModelsRecord.value) : [],
      });
    } catch (error) {
      console.error("Failed to load settings", error);
    } finally {
      set({ isLoading: false });
    }
  },

  setApiKey: async (key: string) => {
    try {
      const collection = database.get<SettingsModel>('settings');

      console.log(collection)
      
      await database.write(async () => {
        // 2. Fetch inside the write block
        const existing = await collection.query(Q.where('key', 'api_key')).fetch();
        console.log(existing)
        if (existing.length > 0) {
          await existing[0].update(rec => { rec.value = key; });
        } else {
          await collection.create(rec => {
            rec.key = 'api_key';
            rec.value = key;
          });
        }
      });
      set({ apiKey: key });
    } catch (error) {
      console.error("Failed to save API Key", error);
    }
  },

  deleteApiKey: async () => {
    try {
      const collection = database.get<SettingsModel>('settings');
      
      await database.write(async () => {
        const existing = await collection.query(Q.where('key', 'api_key')).fetch();
        if (existing.length > 0) {
          await existing[0].destroyPermanently();
        }
      });
      set({ apiKey: null });
    } catch (error) {
      console.error("Failed to delete API Key", error);
    }
  },

  setSelectedModel: async (model: string) => {
    try {
      const collection = database.get<SettingsModel>('settings');

      await database.write(async () => {
        const existing = await collection.query(Q.where('key', 'selected_model')).fetch();
        if (existing.length > 0) {
          await existing[0].update(rec => { rec.value = model; });
        } else {
          await collection.create(rec => {
            rec.key = 'selected_model';
            rec.value = model;
          });
        }
      });
      set({ selectedModel: model });
    } catch (error) {
      console.error("Failed to save model selection", error);
    }
  },

  addCustomModel: async (model: string) => {
    if (!model.trim()) return;
    const newModels = [...get().customModels, model.trim()];
    
    try {
      const collection = database.get<SettingsModel>('settings');

      await database.write(async () => {
        const existing = await collection.query(Q.where('key', 'custom_models')).fetch();
        if (existing.length > 0) {
          await existing[0].update(rec => { rec.value = JSON.stringify(newModels); });
        } else {
          await collection.create(rec => {
            rec.key = 'custom_models';
            rec.value = JSON.stringify(newModels);
          });
        }
      });
      set({ customModels: newModels });
    } catch (error) {
      console.error("Failed to add custom model", error);
    }
  }
}));