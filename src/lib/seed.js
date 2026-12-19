import { addDays, addHours, roundToHalfHour } from "./time.js";

const availabilityDefaults = {
  weekly: [
    { day: "Monday", enabled: true, ranges: ["10:00 AM–1:00 PM", "2:00 PM–6:00 PM"] },
    { day: "Tuesday", enabled: true, ranges: ["10:00 AM–1:00 PM", "2:00 PM–6:00 PM"] },
    { day: "Wednesday", enabled: true, ranges: ["10:00 AM–1:00 PM", "2:00 PM–6:00 PM"] },
    { day: "Thursday", enabled: true, ranges: ["10:00 AM–1:00 PM", "2:00 PM–6:00 PM"] },
    { day: "Friday", enabled: true, ranges: ["10:00 AM–1:00 PM", "2:00 PM–6:00 PM"] },
    { day: "Saturday", enabled: true, ranges: ["11:00 AM–2:00 PM"] },
    { day: "Sunday", enabled: false, ranges: [] },
  ],
  unavailable: [
    { id: "travelling", start: null, end: null, note: "Travelling", allDay: true },
  ],
  rules: { breakMinutes: 15, noticeHours: 24, bookDays: 30 },
};

const pricingDefaults = {
  types: {
    video: { enabled: true, prices: { "15": 1000, "30": 1500, "60": 2800 } },
    voice: { enabled: true, prices: { "15": 800, "30": 1200, "60": 2200 } },
  },
  minimumBrandBudget: 10000,
};

export function createSeed(now = Date.now()) {
  function istSlot(daysAhead, hour, minute = 0) {
    const date = new Date(addDays(now, daysAhead));
    date.setUTCHours(hour - 5, minute - 30, 0, 0);
    return roundToHalfHour(date.getTime());
  }

  const priyaSlot = istSlot(1, 16);
  const rohanSlot = istSlot(2, 11);
  const nehaSlot = priyaSlot;
  const kabirStart = roundToHalfHour(addHours(now, 2.25));

  return {
    users: {
      "aanya@example.com": {
        email: "aanya@example.com",
        name: "Aanya Kapoor",
        username: "aanya",
        firstName: "Aanya",
        lastName: "Kapoor",
        photoDataUrl: "",
        profileComplete: true,
      },
    },
    availability: JSON.parse(JSON.stringify(availabilityDefaults)),
    pricing: JSON.parse(JSON.stringify(pricingDefaults)),
    unavailableDays: [],
    bookingRules: availabilityDefaults.rules,
    requests: {
      fans: [
        { id: "priya", name: "Priya Sharma", handle: "@priya.wellness", type: "Video", duration: 30, price: 1500, firstTime: true, slotStart: priyaSlot, expiresAt: now + 22 * 60 * 60 * 1000, message: "Excited to chat about my wellness routine — first time booking! I'd love tips on building a morning habit." },
        { id: "rohan", name: "Rohan Mehta", handle: "@rohan.lifts", type: "Voice", duration: 15, price: 800, firstTime: false, slotStart: rohanSlot, expiresAt: now + 40 * 60 * 60 * 1000, message: "Quick fitness Q&A, following up on your last reel." },
        { id: "neha", name: "Neha Verma", handle: "@neha.reads", type: "Video", duration: 30, price: 1500, firstTime: true, slotStart: nehaSlot, expiresAt: now + 40 * 60 * 60 * 1000, message: "Excited to chat about my reading routine — first time booking!" },
      ],
      brands: [
        { id: "zomato", name: "Zomato", handle: "@zomato", type: "Video", duration: 30, budget: 25000, barter: false, slotStart: priyaSlot, expiresAt: now + 22 * 60 * 60 * 1000, message: "Would love to discuss a creator collaboration." },
        { id: "lenskart", name: "Lenskart", handle: "@lenskart", type: "Voice", duration: 15, budget: 15000, barter: false, slotStart: rohanSlot, expiresAt: now + 40 * 60 * 60 * 1000, message: "Quick brand collaboration call." },
        { id: "nike", name: "Nike", handle: "@nike", type: "Video", duration: 30, barter: true, slotStart: addDays(now, 3), expiresAt: now + 40 * 60 * 60 * 1000, message: "Exploring a barter collaboration." },
      ],
    },
    upcoming: [
      { id: "kabir", name: "Kabir Singh", type: "Video", duration: 30, price: 1500, start: kabirStart, end: kabirStart + 30 * 60 * 1000 },
      { id: "ananya", name: "Ananya Rao", type: "Voice", duration: 15, price: 800, start: istSlot(2, 18), end: istSlot(2, 18) + 15 * 60 * 1000 },
      { id: "meera", name: "Meera Iyer", type: "Video", duration: 30, price: 1500, start: istSlot(5, 12), end: istSlot(5, 12) + 30 * 60 * 1000 },
      { id: "mamaearth", name: "Mamaearth", type: "Brand", duration: 30, price: 25000, brand: true, start: istSlot(3, 14), end: istSlot(3, 14) + 30 * 60 * 1000 },
    ],
    pastCalls: [
      { id: "past-1", name: "Alia Sen", start: addDays(now, -2), type: "Video", duration: 30 },
      { id: "past-2", name: "Arjun Shah", start: addDays(now, -5), type: "Voice", duration: 15 },
    ],
    setup: { hoursSaved: true, pricingSaved: true },
  };
}
