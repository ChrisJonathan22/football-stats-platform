export async function fetchLeagues () {
    // Get leagues data
    const response = await fetch(
        `https://www.thesportsdb.com/api/v1/json/123/all_leagues.php`
    );

     // Check for errors
    if (!response.ok) {
        throw new Error("Failed to fetch leagues");
    }

    // Get response data in json
    const data = await response.json();
    
    return data.leagues;
}