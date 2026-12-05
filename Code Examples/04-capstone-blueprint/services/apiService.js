// Centralized API Service Layer — keeps fetch() logic out of DOM event listeners
const BASE_URL = "https://jsonplaceholder.typicode.com";

async function request(endpoint, options = {}) {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
        ...options,
        headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            ...options.headers,
        },
    });

    if (!response.ok) {
        throw new Error(`API Request Failed [${response.status}]: ${endpoint}`);
    }

    return response.json();
}

export const ApiService = {
    getItems: () => request("/posts?_limit=10"),
    getItemById: (id) => request(`/posts/${id}`),
    createItem: (payload) =>
        request("/posts", {
            method: "POST",
            body: JSON.stringify(payload),
        }),
};
