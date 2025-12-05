
import { Database } from '@nozbe/watermelondb';
import SQLiteAdapter from '@nozbe/watermelondb/adapters/sqlite';
import { mySchema } from './schema';
import TripModel from './tripModal';
import SettingsModel from './SettingsModal';

const adapter = new SQLiteAdapter({
  schema: mySchema,
  // (You might want to comment out jsi: true if you have issues on Android without advanced setup)
  jsi: false, 
  onSetUpError: error => {
    console.error('Database failed to load', error);
  },
});

export const database = new Database({
  adapter,
  modelClasses: [TripModel, SettingsModel],
});

export const tripsCollection = database.get<TripModel>('trips');
export const settingsCollection = database.get<SettingsModel>('settings');
