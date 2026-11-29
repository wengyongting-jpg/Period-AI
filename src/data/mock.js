// All records below are mock data. Nothing is fetched, uploaded or persisted:
// a refresh returns the prototype to this initial state.

export function createInitialState() {
  return {
    currentCycleDay: 24,
    pending: null,
    memories: [
      {
        id: "m1",
        date: "Mar 5",
        cycle: "Current cycle",
        symptom: "fatigue",
        duration: "Today",
        severity: "4/10",
        cycleDay: 24,
        timestamp: "Today · 10:42",
        source: "User reported",
      },
      {
        id: "m2",
        date: "Mar 4",
        cycle: "Current cycle",
        symptom: "fatigue",
        duration: "Today",
        severity: "6/10",
        cycleDay: 23,
        timestamp: "Mar 4 · 18:10",
        source: "User reported",
      },
      {
        id: "m3",
        date: "Feb 12",
        cycle: "Previous cycle",
        symptom: "fatigue",
        duration: "1 day",
        severity: "mild",
        cycleDay: 21,
        timestamp: "Feb 12 · 09:20",
        source: "User reported",
      },
      {
        id: "m4",
        date: "Jan 15",
        cycle: "Two cycles ago",
        symptom: "low energy",
        duration: "1 day",
        severity: "mild",
        cycleDay: 20,
        timestamp: "Jan 15 · 08:55",
        source: "User reported",
      },
    ],
    confirmedIds: ["m1", "m2", "m3", "m4"],
  };
}
