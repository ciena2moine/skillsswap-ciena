// API functions
const API_BASE_URL = "https://skillswap-backend-sskw.onrender.com/api/skills";

// Fetch all skills from the backend
async function fetchSkills() {
    try {
        const response = await fetch(API_BASE_URL);

        if (!response.ok) {
            throw new Error("Failed to fetch skills");
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Error fetching skills:", error);
        throw error;
    }
}

// Create a new skill in the backend
async function createSkill(skillData) {
    try {
        const response = await fetch(API_BASE_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(skillData)
        });

        if (!response.ok) {
            throw new Error("Failed to create skill");
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Error creating skill:", error);
        throw error;
    }
}

// Make functions available globally
window.apiService = { fetchSkills, createSkill };