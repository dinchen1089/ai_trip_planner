
import { appSchema, tableSchema } from '@nozbe/watermelondb';

export const mySchema = appSchema({
    version: 2,
    tables: [
        tableSchema({
            name: 'trips',
            columns: [
                { name: 'destination', type: 'string' },
                { name: 'trip_summary', type: 'string' },
                { name: 'total_cost', type: 'number' },
                { name: 'currency', type: 'string' },
                { name: 'nights', type: 'number' },
                { name: 'full_json', type: 'string' }, // We store the full JSON object to reconstruct the complex nested structure easily
                { name: 'created_at', type: 'number' },
            ],
        }),
        tableSchema({
      name: 'settings',
      columns: [
        { name: 'key', type: 'string', isIndexed: true },
        { name: 'value', type: 'string' },
      ],
    }),
    ],
});
