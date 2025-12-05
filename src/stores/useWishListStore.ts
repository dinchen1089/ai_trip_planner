import { TripPlan } from './../types/types';
import { create } from "zustand";
import { database, tripsCollection } from "../db";
import TripModel from "../db/tripModal";

interface WishList {
    savedTrips: TripModel[],
    loading: boolean,
    loadWishList: () => Promise<void>
    addToWishList: (plan: TripPlan) => Promise<void>
    removeFromWishList: (id: string) => Promise<void>
    isTripSaved: (destination: TripPlan) => boolean;
}


export const useWishList = create<WishList>((set, get) => ({
    savedTrips: [],
    loading: false,
    loadWishList: async () => {
        set({ loading: true })
        try {
            const trips = await tripsCollection.query().fetch();
            set({ savedTrips: trips })
        } catch (error) {
            console.log("Failled to load the wish list");
        } finally {
            set({ loading: false })
        }
    },
    
    addToWishList: async (plan: TripPlan) => {
        if (get().isTripSaved(plan)) {
      return;
    }
        try {
            await database.write(async () => {
                await tripsCollection.create(trip => {
                    trip.destination = plan.destination;
                    trip.tripSummary = plan.tripSummary;
                    trip.totalCost = plan.totalCostEstimate;
                    trip.currency = plan.currency;
                    trip.nights = plan.days.length;
                    trip.fullJson = JSON.stringify(plan);
                });
            })
            await get().loadWishList();
        } catch (error) {

            console.error("Faile do add to the wish list")
        }

    },

    removeFromWishList: async (id: string) => {
        try {
            const trip = await tripsCollection.find(id);
            await database.write(async () => {

                await trip.markAsDeleted();
                await trip.destroyPermanently();
            })
            await get().loadWishList();
        } catch {
            console.log("Failed to delete trip")
        }
    },
     isTripSaved: (plan: TripPlan) => {
    return get().savedTrips.some(t => 
      t.destination === plan.destination && 
      t.totalCost === plan.totalCostEstimate && 
      t.nights === plan.days.length
    );}


}))


