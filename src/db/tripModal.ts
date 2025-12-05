import { Model } from '@nozbe/watermelondb';
import { field, text, date, readonly } from '@nozbe/watermelondb/decorators';

export default class TripModel extends Model {
  static table = 'trips';
  @text('destination') destination!: string;
  @text('trip_summary') tripSummary!: string;
  @field('total_cost') totalCost!: number;
  @text('currency') currency!: string;
  @field('nights') nights!: number;
  @text('full_json') fullJson!: string;
  @readonly @date('created_at') createdAt!: Date;

  get plan() {
    return JSON.parse(this.fullJson);
  }
}