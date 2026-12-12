import React, { useState } from "react";
import LeaguesDropdown from "../../../shared/ui/LeaguesDropdown";

function TeamsPage() {
  const [selectedLeague, setSelectedLeague] = useState("");
  return (
    <div>
      <h1>Teams Page</h1>
      <p>Welcome to the teams page!</p>
      <LeaguesDropdown setLeague={setSelectedLeague} />
    </div>
  );
}

export default TeamsPage;
