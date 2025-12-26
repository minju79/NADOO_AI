// Google Sheets API Wrapper
const SHEET_API_URL = "https://script.google.com/macros/s/AKfycbyPAXlTsaO_mlyX5Jzx0az7ZOe0fzChUII7JO8Q8OOF5gLsz0ZgBWYQZyQLDf-CmTdh/exec";

export async function fetchApartmentData() {
    try {
        const response = await fetch(SHEET_API_URL);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        return data; // Array of objects
    } catch (error) {
        console.error("Failed to fetch data from Google Sheet:", error);
        return []; // Return empty array on failure to prevent crash
    }
}
