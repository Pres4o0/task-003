async function fetchUserData(userId) {
    try {
        const res = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`);

        if (!res.ok) {
            throw new Error("Failed to fetch user!");          
        }
        const data = await res.json();
        console.log(`Name: ${data.name}, Email: ${data.email}`);
    } catch (err) {
        console.error(err);
    }
};
fetchUserData(10);