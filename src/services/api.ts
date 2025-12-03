import { TripPlan } from './../types/types';
import { OPENAI_API_KEY } from "./env";

export async function generateItinerary(
  destination: string,
  nights: number,
  budget: string,
  style: string,
  groupSize: string,
  interests: string[]
): Promise<TripPlan> {
  const systemInstruction = `
    You are an expert travel planner called TripPlannerAI. 
    Create a detailed, realistic day-by-day itinerary in JSON format.
    
    Rules:
    1. Plan for exactly the number of nights specified.
    2. Respect the budget (Low, Medium, High) and Group Size.
    3. Prioritize the user's specific Interests.
    4. 'type' must be: 'activity', 'food', 'transport', 'accommodation'.
    
    Output Schema:
    {
      "destination": "City, Country",
      "currency": "CODE",
      "totalCostEstimate": number,
      "tripSummary": "Short vibe summary",
      "days": [
        {
          "dayNumber": 1,
          "summary": "Focus of the day",
          "dailyTotal": number,
          "activities": [
            {
              "title": "Title",
              "startTime": "HH:MM",
              "duration": "e.g. 2h",
              "costEstimate": number,
              "description": "Short description.",
              "type": "activity",
              "location": "Address"
            }
          ]
        }
      ]
    }
  `;

  const interestString = interests.length > 0 ? interests.join(", ") : "General sightseeing";

  const prompt = `
    Destination: ${destination}
    Duration: ${nights} nights
    Budget: ${budget}
    Travel Style: ${style}
    Group Size: ${groupSize}
    Interests: ${interestString}
    
    Generate the JSON itinerary.
  `;

  try {
    const resp = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model: "gpt-5-nano",
        messages: [
          { role: 'system', content: systemInstruction },
          { role: "user", content: prompt }
        ]
      })
    });

    if (!resp.ok) {
      const body = await resp.text();
      throw new Error(
        `AI service error: ${resp.status}. ${body || "No response body."}`
      );
    }

    const data = await resp.json();
    const content = data?.choices?.[0]?.message?.content?.trim();

    if (!content) {
      throw new Error("AI returned empty response. Try changing inputs.");
    }

    try {
      return JSON.parse(content);
    } catch (err) {
      console.error("JSON Parse Error:", err, "\nRaw AI Content:", content);
      throw new Error(
        "Could not process itinerary. AI returned invalid format. Please try again."
      );
    }

  } catch (error: any) {
    console.error("AI Generation Error:", error);

    // Return a clean UI-friendly message
    throw new Error(
      error?.message ||
      "Something went wrong while generating your itinerary. Please try again."
    );
  }
}
