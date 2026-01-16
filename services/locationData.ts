
export const countries = ["United States", "India", "United Kingdom", "Canada", "Australia"];

export const regionData: Record<string, { states: string[]; districts: Record<string, string[]> }> = {
  "United States": {
    states: ["California", "New York", "Texas"],
    districts: {
      "California": ["Los Angeles", "San Diego", "San Francisco"],
      "New York": ["Manhattan", "Brooklyn", "Queens"],
      "Texas": ["Houston", "Austin", "Dallas"]
    }
  },
  "India": {
    states: ["Maharashtra", "Karnataka", "Delhi"],
    districts: {
      "Maharashtra": ["Mumbai", "Pune", "Nagpur"],
      "Karnataka": ["Bangalore", "Mysore", "Hubli"],
      "Delhi": ["New Delhi", "North Delhi", "South Delhi"]
    }
  },
  "United Kingdom": {
    states: ["England", "Scotland", "Wales"],
    districts: {
      "England": ["Greater London", "Manchester", "Birmingham"],
      "Scotland": ["Edinburgh", "Glasgow", "Aberdeen"],
      "Wales": ["Cardiff", "Swansea", "Newport"]
    }
  }
};
