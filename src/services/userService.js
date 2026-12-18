const API_URL = "https://jsonplaceholder.typicode.com/users";

export async function getUsers() {
    const response = await fetch(API_URL);

    if (!response.ok) {
        throw new Error("Failed to fetch users.");
    }

    return await response.json();
}

export async function getUserById(id) {
    const response = await fetch(`${API_URL}/${id}`);

    if (!response.ok) {
        throw new Error("Failed to fetch user details.");
    }

    return await response.json();
}