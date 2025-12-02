// LocalStorage utility functions for demo data persistence

const STORAGE_KEYS = {
  ORPHANS: "handsOnHope_orphans",
  NEEDS: "handsOnHope_needs",
  EVENTS: "handsOnHope_events",
  DONATIONS: "handsOnHope_donations",
  VOLUNTEERS: "handsOnHope_volunteers",
  STATS: "handsOnHope_stats",
  TESTIMONIALS: "handsOnHope_testimonials",
  DONOR_PREFERENCES: "handsOnHope_donorPreferences",
  USER_DONATIONS: "handsOnHope_userDonations",
  USER_RSVPS: "handsOnHope_userRSVPs",
};

// Initialize data from sample-data.json
export const initializeData = async () => {
  try {
    const response = await fetch("/data/sample-data.json");
    const sampleData = await response.json();

    // Only initialize if data doesn't exist
    if (!localStorage.getItem(STORAGE_KEYS.ORPHANS)) {
      localStorage.setItem(
        STORAGE_KEYS.ORPHANS,
        JSON.stringify(sampleData.orphans),
      );
    }
    if (!localStorage.getItem(STORAGE_KEYS.NEEDS)) {
      localStorage.setItem(
        STORAGE_KEYS.NEEDS,
        JSON.stringify(sampleData.needs),
      );
    }
    if (!localStorage.getItem(STORAGE_KEYS.EVENTS)) {
      localStorage.setItem(
        STORAGE_KEYS.EVENTS,
        JSON.stringify(sampleData.events),
      );
    }
    if (!localStorage.getItem(STORAGE_KEYS.DONATIONS)) {
      localStorage.setItem(
        STORAGE_KEYS.DONATIONS,
        JSON.stringify(sampleData.donations),
      );
    }
    if (!localStorage.getItem(STORAGE_KEYS.VOLUNTEERS)) {
      localStorage.setItem(
        STORAGE_KEYS.VOLUNTEERS,
        JSON.stringify(sampleData.volunteers),
      );
    }
    if (!localStorage.getItem(STORAGE_KEYS.STATS)) {
      localStorage.setItem(
        STORAGE_KEYS.STATS,
        JSON.stringify(sampleData.stats),
      );
    }
    if (!localStorage.getItem(STORAGE_KEYS.TESTIMONIALS)) {
      localStorage.setItem(
        STORAGE_KEYS.TESTIMONIALS,
        JSON.stringify(sampleData.testimonials),
      );
    }
  } catch (error) {
    console.error("Failed to initialize data:", error);
  }
};

// Get data from localStorage
export const getData = (key) => {
  try {
    const data = localStorage.getItem(STORAGE_KEYS[key]);
    return data ? JSON.parse(data) : null;
  } catch (error) {
    console.error(`Failed to get ${key}:`, error);
    return null;
  }
};

// Save data to localStorage
export const saveData = (key, data) => {
  try {
    localStorage.setItem(STORAGE_KEYS[key], JSON.stringify(data));
    return true;
  } catch (error) {
    console.error(`Failed to save ${key}:`, error);
    return false;
  }
};

// Reset all data to sample data
export const resetData = async () => {
  try {
    const response = await fetch("/data/sample-data.json");
    const sampleData = await response.json();

    localStorage.setItem(
      STORAGE_KEYS.ORPHANS,
      JSON.stringify(sampleData.orphans),
    );
    localStorage.setItem(STORAGE_KEYS.NEEDS, JSON.stringify(sampleData.needs));
    localStorage.setItem(
      STORAGE_KEYS.EVENTS,
      JSON.stringify(sampleData.events),
    );
    localStorage.setItem(
      STORAGE_KEYS.DONATIONS,
      JSON.stringify(sampleData.donations),
    );
    localStorage.setItem(
      STORAGE_KEYS.VOLUNTEERS,
      JSON.stringify(sampleData.volunteers),
    );
    localStorage.setItem(STORAGE_KEYS.STATS, JSON.stringify(sampleData.stats));
    localStorage.setItem(
      STORAGE_KEYS.TESTIMONIALS,
      JSON.stringify(sampleData.testimonials),
    );

    // Clear user-specific data
    localStorage.removeItem(STORAGE_KEYS.DONOR_PREFERENCES);
    localStorage.removeItem(STORAGE_KEYS.USER_DONATIONS);
    localStorage.removeItem(STORAGE_KEYS.USER_RSVPS);

    return true;
  } catch (error) {
    console.error("Failed to reset data:", error);
    return false;
  }
};

// Add a donation
export const addDonation = (donation) => {
  const donations = getData("DONATIONS") || [];
  const newDonation = {
    ...donation,
    id: `DON${String(donations.length + 1).padStart(3, "0")}`,
    date: new Date().toISOString().split("T")[0],
  };

  donations.push(newDonation);
  saveData("DONATIONS", donations);

  // Update need current amount
  if (donation.needId) {
    const needs = getData("NEEDS") || [];
    const needIndex = needs.findIndex((n) => n.id === donation.needId);
    if (needIndex !== -1) {
      needs[needIndex].currentAmount += donation.amount;
      saveData("NEEDS", needs);
    }
  }

  // Update stats
  const stats = getData("STATS") || { fundsRaised: 0 };
  stats.fundsRaised += donation.amount;
  saveData("STATS", stats);

  // Update donor preferences
  updateDonorPreferences(donation.category);

  return newDonation;
};

// Update donor preferences for recommendations
const updateDonorPreferences = (category) => {
  const preferences = getData("DONOR_PREFERENCES") || {};
  preferences[category] = (preferences[category] || 0) + 1;
  saveData("DONOR_PREFERENCES", preferences);
};

// Get donor preferences
export const getDonorPreferences = () => {
  return getData("DONOR_PREFERENCES") || {};
};

// Add a volunteer
export const addVolunteer = (volunteer) => {
  const volunteers = getData("VOLUNTEERS") || [];
  const newVolunteer = {
    ...volunteer,
    id: `VOL${String(volunteers.length + 1).padStart(3, "0")}`,
    joinDate: new Date().toISOString().split("T")[0],
  };

  volunteers.push(newVolunteer);
  saveData("VOLUNTEERS", volunteers);

  // Update stats
  const stats = getData("STATS") || { volunteers: 0 };
  stats.volunteers += 1;
  saveData("STATS", stats);

  return newVolunteer;
};

// RSVP to an event
export const rsvpToEvent = (eventId, userName) => {
  const events = getData("EVENTS") || [];
  const eventIndex = events.findIndex((e) => e.id === eventId);

  if (eventIndex !== -1) {
    events[eventIndex].volunteersRegistered += 1;
    saveData("EVENTS", events);

    // Track user RSVPs
    const userRSVPs = getData("USER_RSVPS") || [];
    userRSVPs.push({ eventId, userName, date: new Date().toISOString() });
    saveData("USER_RSVPS", userRSVPs);

    return true;
  }

  return false;
};

export default {
  initializeData,
  getData,
  saveData,
  resetData,
  addDonation,
  addVolunteer,
  rsvpToEvent,
  getDonorPreferences,
  STORAGE_KEYS,
};
