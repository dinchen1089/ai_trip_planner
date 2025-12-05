
import { Model } from '@nozbe/watermelondb';
import { text } from '@nozbe/watermelondb/decorators';

export default class SettingsModel extends Model {
  static table = 'settings';

  @text('key') key!: string;
  @text('value') value!: string;
}
