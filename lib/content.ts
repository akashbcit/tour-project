export const site = {
  name: "Satyam Tours & Travels",
  shortName: "SATYAM",
  tagline: "Journeys that stay with you.",
  location: "Katra, Jammu & Kashmir, India",
  contactPerson: "Amit Thakur",
  // Replace these values with the verified details from the original business profile.
  phone: process.env.NEXT_PUBLIC_CONTACT_PHONE || "+91-XXXXXXXXXX",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@example.com",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "91XXXXXXXXXX",
  instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL || "https://instagram.com/",
  facebook: process.env.NEXT_PUBLIC_FACEBOOK_URL || "https://facebook.com/",
};

export const packages = [
  {
    slug: "kashmir-divine-yatra",
    name: "Kashmir & Divine Yatra",
    duration: "6 Nights / 7 Days",
    region: "Kashmir · Katra",
    description: "A thoughtfully paced journey pairing Kashmir's celebrated valleys with time in Katra for your pilgrimage plans.",
    image: "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=1400&q=85",
    tag: "Signature journey",
    highlights: ["Kashmir valley experiences", "Time in Katra", "Flexible trip planning"],
    itinerary: [
      ["Day 1", "Arrive and settle in", "Arrival coordination and an easy first evening. Final route depends on your confirmed arrival point."],
      ["Day 2", "Explore Srinagar", "Discover the city and its lakeside atmosphere at a comfortable pace."],
      ["Day 3", "Gulmarg excursion", "Spend the day amid mountain scenery. Activities are seasonal and weather dependent."],
      ["Day 4", "Pahalgam landscapes", "Enjoy the valley, riverside views and local sightseeing."],
      ["Day 5", "Continue your Kashmir journey", "A flexible day for the experiences agreed in your final itinerary."],
      ["Day 6", "Travel towards Katra", "Transfer planning and time to prepare for your pilgrimage."],
      ["Day 7", "Departure", "Departure assistance according to your onward travel schedule."]
    ],
    inclusions: ["Accommodation and meal plan as confirmed in your quotation", "Local transfers as per the final itinerary", "Trip coordination and assistance"],
    note: "This is an editable sample itinerary based on the 6 Nights / 7 Days circuit referenced in the existing business information. Confirm route, inclusions, hotel category and price before publishing."
  },
  {
    slug: "kashmir-valley-escape",
    name: "Kashmir Valley Escape",
    duration: "4 Nights / 5 Days",
    region: "Srinagar · Gulmarg · Pahalgam",
    description: "A short escape built around alpine views, peaceful lakes and the iconic landscapes of Kashmir.",
    image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1400&q=85",
    tag: "Valley favourite",
    highlights: ["Srinagar", "Gulmarg", "Pahalgam"],
    itinerary: [
      ["Day 1", "Arrive in Srinagar", "Arrival and hotel check-in."],
      ["Day 2", "Srinagar experiences", "Explore the city and lakeside highlights."],
      ["Day 3", "Gulmarg", "A day among mountain scenery."],
      ["Day 4", "Pahalgam", "Discover the valley at an unhurried pace."],
      ["Day 5", "Departure", "Transfer for your onward journey."]
    ],
    inclusions: ["Accommodation as quoted", "Transfers as agreed", "Local trip assistance"],
    note: "Sample package framework. Confirm exact inclusions, availability and price."
  },
  {
    slug: "gulmarg-mountain-break",
    name: "Gulmarg Mountain Break",
    duration: "3 Nights / 4 Days",
    region: "Srinagar · Gulmarg",
    description: "A mountain-focused getaway for travellers drawn to open meadows, dramatic peaks and seasonal snow.",
    image: "https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=1400&q=85",
    tag: "Mountain escape",
    highlights: ["Gulmarg landscapes", "Seasonal experiences", "Scenic road journey"],
    itinerary: [
      ["Day 1", "Arrive in Srinagar", "Arrival and check-in."],
      ["Day 2", "Gulmarg day", "Explore Gulmarg and choose available seasonal activities."],
      ["Day 3", "A slower mountain day", "Enjoy free time or add-on experiences."],
      ["Day 4", "Departure", "Return transfer and onward travel."]
    ],
    inclusions: ["Accommodation as quoted", "Transfers as agreed", "Local trip assistance"],
    note: "Sample package framework. Confirm exact inclusions, availability and price."
  },
  {
    slug: "katra-pilgrimage-assist",
    name: "Katra Pilgrimage Assist",
    duration: "Customisable",
    region: "Katra · Jammu",
    description: "Practical travel coordination for guests visiting Katra and planning their pilgrimage journey.",
    image: "https://images.unsplash.com/photo-1606293926075-69a00dbfde81?auto=format&fit=crop&w=1400&q=85",
    tag: "Pilgrimage",
    highlights: ["Katra coordination", "Travel assistance", "Flexible duration"],
    itinerary: [
      ["Plan", "Share your travel details", "Tell us your arrival, departure and assistance requirements."],
      ["Coordinate", "Confirm your arrangements", "Receive a clear plan and written quotation."],
      ["Travel", "Get local assistance", "Follow the confirmed arrangements during your stay."]
    ],
    inclusions: ["Services only as listed in the confirmed quotation"],
    note: "Service scope and any pilgrimage-related arrangements must be confirmed directly with the operator."
  }
];

export const destinations = [
  { name: "Srinagar", subtitle: "Lakeside calm & city culture", image: "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=1200&q=85", text: "A natural starting point for exploring Kashmir, with lakeside views, gardens and mountain backdrops." },
  { name: "Gulmarg", subtitle: "High-altitude mountain beauty", image: "https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=1200&q=85", text: "Known for expansive meadows, mountain scenery and seasonal snow experiences." },
  { name: "Pahalgam", subtitle: "Rivers, pine forests & valleys", image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1200&q=85", text: "A scenic valley escape with riverside landscapes and a relaxed mountain atmosphere." },
  { name: "Katra", subtitle: "A gateway for your yatra", image: "https://images.unsplash.com/photo-1606293926075-69a00dbfde81?auto=format&fit=crop&w=1200&q=85", text: "A key base for travellers planning a pilgrimage visit and onward travel in the Jammu region." },
  { name: "Ladakh", subtitle: "Big skies & rugged horizons", image: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1200&q=85", text: "A dramatic high-altitude region to consider for a separate, carefully planned journey." }
];

export const faqs = [
  ["How do I enquire about a tour package?", "Use the enquiry form or WhatsApp link with your travel dates, number of guests and preferred destinations. The team can then confirm availability and share a quotation."],
  ["Can an itinerary be customised?", "The packages are presented as starting points. Ask the team to confirm whether dates, route, accommodation and activities can be tailored to your requirements."],
  ["Are package prices shown online?", "Prices are intentionally not published in this starter build because current rates were not verifiable. Request a written quotation for your dates and group size."],
  ["Are transfers and accommodation included?", "Inclusions vary by package. Confirm the hotel category, meal plan, vehicle type, transfers, taxes and exclusions in writing before booking."],
  ["Can you help with travel in Katra?", "Katra concierge and travel coordination are part of the service information identified for the business. Confirm the exact assistance available directly with the team."],
  ["Are sightseeing activities guaranteed?", "Mountain and outdoor activities can depend on weather, road conditions, season and local operating rules. Confirm availability close to your travel date."]
];

export const reviews = [
  { source: "Google", title: "Google traveller reviews", description: "Connect the verified Google Business Profile to show the latest rating and customer feedback.", url: "https://www.google.com/search?q=Satyam+Tours+and+Travels+Katra+reviews" },
  { source: "Justdial", title: "Justdial customer feedback", description: "Add the correct Justdial listing URL and verified review details before launch.", url: "https://www.justdial.com/" }
];
