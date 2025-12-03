import { TripPlan } from './../types/types';
// import { TripPlan } from '../types';
export const MOCK_TRIP_PLAN: TripPlan = {
  destination: "Kyoto, Japan",
  currency: "JPY",
  totalCostEstimate: 45000,
  tripSummary: "A balanced 3-day journey through ancient temples, bamboo forests, and culinary delights in Japan's cultural capital.",
  days: [
    {
      dayNumber: 1,
      summary: "Arrival and Southern Kyoto Icons",
      dailyTotal: 12000,
      activities: [
        {
          title: "Arrival at Kyoto Station",
          startTime: "10:00",
          duration: "30m",
          costEstimate: 0,
          description: "Arrive via Shinkansen. Admire the modern architecture of the station building before heading out.",
          type: "transport",
          location: "Kyoto Station, Shimogyo Ward"
        },
        {
          title: "Fushimi Inari Taisha",
          startTime: "11:00",
          duration: "2h",
          costEstimate: 0,
          description: "Explore the thousands of vermilion torii gates winding up the sacred Mount Inari. A photo opportunity not to be missed.",
          type: "activity",
          location: "68 Fukakusa Yabunouchicho"
        },
        {
          title: "Kitsune Udon Lunch",
          startTime: "13:30",
          duration: "1h",
          costEstimate: 1500,
          description: "Enjoy a bowl of Udon topped with sweet fried tofu, a local specialty near the shrine.",
          type: "food",
          location: "Kendonya, Fushimi"
        },
        {
          title: "Tofuku-ji Temple",
          startTime: "15:00",
          duration: "1h 30m",
          costEstimate: 1000,
          description: "Visit one of the five great Zen temples of Kyoto, famous for its spectacular autumn colors and Sanmon gate.",
          type: "activity",
          location: "15-778 Honmachi, Higashiyama"
        },
        {
          title: "Check-in: Ryokan Shimizu",
          startTime: "17:30",
          duration: "N/A",
          costEstimate: 9500,
          description: "Traditional Japanese inn experience with tatami mats and futons.",
          type: "accommodation",
          location: "Shimogyo Ward"
        }
      ]
    },
    {
      dayNumber: 2,
      summary: "Arashiyama Bamboo & Golden Pavilion",
      dailyTotal: 15500,
      activities: [
        {
          title: "Arashiyama Bamboo Grove",
          startTime: "08:00",
          duration: "1h",
          costEstimate: 0,
          description: "Walk through the soaring stalks of bamboo in this mesmerizing natural forest. Best visited early to avoid crowds.",
          type: "activity",
          location: "Arashiyama, Ukyo Ward"
        },
        {
          title: "Tenryu-ji Temple",
          startTime: "09:30",
          duration: "1h",
          costEstimate: 500,
          description: "A World Heritage site with one of the finest gardens in Kyoto, blending perfectly with the surrounding mountains.",
          type: "activity",
          location: "Susukinobaba-cho, Saga-Tenryuji"
        },
        {
          title: "Bus to Northern Kyoto",
          startTime: "11:00",
          duration: "45m",
          costEstimate: 230,
          description: "Take the city bus towards the Golden Pavilion area.",
          type: "transport",
          location: "Arashiyama Bus Stop"
        },
        {
          title: "Kinkaku-ji (Golden Pavilion)",
          startTime: "12:00",
          duration: "1h",
          costEstimate: 500,
          description: "The top two floors are completely covered in gold leaf. A stunning sight reflected in the pond.",
          type: "activity",
          location: "1 Kinkakujicho, Kita Ward"
        },
        {
          title: "Kaiseki Dinner",
          startTime: "19:00",
          duration: "2h",
          costEstimate: 14000,
          description: "A traditional multi-course Japanese dinner featuring seasonal local ingredients.",
          type: "food",
          location: "Gion District"
        }
      ]
    },
    {
      dayNumber: 3,
      summary: "Higashiyama History & Departure",
      dailyTotal: 17500,
      activities: [
        {
          title: "Kiyomizu-dera",
          startTime: "09:00",
          duration: "1h 30m",
          costEstimate: 400,
          description: "Famous for its wooden stage that juts out from the main hall, offering a panoramic view of the city.",
          type: "activity",
          location: "1-294 Kiyomizu, Higashiyama"
        },
        {
          title: "Matcha Tea Ceremony",
          startTime: "11:00",
          duration: "1h",
          costEstimate: 3000,
          description: "Experience the art of tea preparation in a traditional tea house.",
          type: "activity",
          location: "Camellia Flower Teahouse"
        },
        {
          title: "Souvenir Shopping at Nishiki Market",
          startTime: "13:00",
          duration: "1h 30m",
          costEstimate: 5000,
          description: "Known as 'Kyoto's Kitchen', buy tsukemono (pickles), tea, and sweets.",
          type: "food",
          location: "Nishikikoji-dori"
        },
        {
          title: "Express Train to Airport",
          startTime: "15:30",
          duration: "1h 15m",
          costEstimate: 3000,
          description: "Haruka Express train back to Kansai International Airport.",
          type: "transport",
          location: "Kyoto Station"
        }
      ]
    }
  ]
};