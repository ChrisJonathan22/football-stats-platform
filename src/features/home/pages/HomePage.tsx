import React, { useState } from "react";
import LeaguesDropdown from "../../../shared/ui/LeaguesDropdown";
import LeagueStanding from "../../../shared/ui/LeagueStanding";

function HomePage() {
  const [selectedLeague, setSelectedLeague] = useState("");

  return (
    <div>
      <h1>Welcome to Football Stats</h1>
      <p>Latest standings and upcoming fixtures from around the world.</p>
      <LeaguesDropdown setLeague={setSelectedLeague} />
      <LeagueStanding leagueId={selectedLeague} />
    </div>
  );
}

export default HomePage;
