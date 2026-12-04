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


export async function fetchLeagueStanding (leagueId: string) {
    // Get league standing data
    const response = await fetch(
        `https://www.thesportsdb.com/api/v1/json/123/lookuptable.php?l=${leagueId}`
    );

     // Check for errors
    if (!response.ok) {
        throw new Error("Failed to fetch league standing");
    }

    // Get response data in json
    const data = await response.json();

    console.log("League standing data...", data.table);
    
    return data.table;
}


fetchLeagueStanding("4328");