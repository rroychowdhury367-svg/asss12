const STORAGE_KEY = "ecommerce-redux-state";

export function loadState() {
  try {
    const savedState = localStorage.getItem(STORAGE_KEY);

    if (savedState === null) {
      return undefined;
    }

    return JSON.parse(savedState);

  } catch (error) {
    console.error("Error loading saved data:", error);
    return undefined;
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(state)
    );

  } catch (error) {
    console.error("Error saving data:", error);
  }
}