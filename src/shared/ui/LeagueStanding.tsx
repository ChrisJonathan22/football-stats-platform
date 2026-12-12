import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchLeagueStanding } from "../api/leagues";
import MenuItem from "@mui/material/MenuItem";
// import type { SelectChangeEvent } from "@mui/material/Select";
// import Select from "@mui/material/Select";

interface LeagueStandingProps {
  leagueId: string;
}

function LeagueStanding({ leagueId }: LeagueStandingProps) {
  const id = React.useId();
  const noLabelId = React.useId();
  const [league, setLeague] = useState("");

  const {
    data: leagueStandingResponse,
    isLoading,
    isSuccess,
    isError,
  } = useQuery({
    queryKey: ["leagueStandingData", leagueId],
    queryFn: () => fetchLeagueStanding(leagueId),
    enabled: true,
  });

  console.log("Leagues data...", leagueStandingResponse);

  interface Team {
    idTeam: string;
    strTeam: string;
    intRank: string;
    intPlayed: string;
    intWin: string;
    intDraw: string;
    intLoss: string;
    intGoalDifference: string;
    intPoints: string;
  }

  return (
    <>
      <div>
        <h1>League Standings</h1>
        {/* <FormControl sx={{ m: 1, minWidth: 120 }}>
          <InputLabel id={`${id}-label`}>Age</InputLabel>
          <Select
            aria-describedby={`${id}-helper-text`}
            labelId={`${id}-label`}
            id={id}
            value={age}
            label="Age"
            onChange={handleChange}
          >
            <MenuItem value="">
              <em>None</em>
            </MenuItem>
            <MenuItem value={10}>Ten</MenuItem>
            <MenuItem value={20}>Twenty</MenuItem>
            <MenuItem value={30}>Thirty</MenuItem>
          </Select>
          <FormHelperText id={`${id}-helper-text`}>
            Visible label and helper text
          </FormHelperText>
        </FormControl> */}

        {/* <FormControl sx={{ m: 1, minWidth: 120 }}>
          <InputLabel id={`${id}-label`}>League</InputLabel>
          <Select
            labelId={`${id}-label`}
            id={id}
            value={league}
            label="League"
            onChange={handleChange}
          >
            {leaguesResponse?.map((league: League) => {
              return (
                <MenuItem key={league.idLeague} value={league.idLeague}>
                  {league.strLeague}
                </MenuItem>
              );
            })}
          </Select>
        </FormControl> */}

        {leagueStandingResponse?.map((league: Team) => {
          return (
            <p key={league.idTeam}>
              {league.strTeam} - Rank: {league.intRank}, Played:{" "}
              {league.intPlayed}, Wins: {league.intWin}, Draws: {league.intDraw}
              , Losses: {league.intLoss}, Goal Difference:{" "}
              {league.intGoalDifference}, Points: {league.intPoints}
            </p>
          );
        })}
      </div>
    </>
  );
}

export default LeagueStanding;
