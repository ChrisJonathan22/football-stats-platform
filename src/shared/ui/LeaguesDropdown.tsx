import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchLeagues } from "../api/leagues";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormHelperText from "@mui/material/FormHelperText";
import FormControl from "@mui/material/FormControl";
import type { SelectChangeEvent } from "@mui/material/Select";
import Select from "@mui/material/Select";

interface LeaguesDropdownProps {
  setLeague: (leagueId: string) => void;
}

function LeaguesDropdown({ setLeague }: LeaguesDropdownProps) {
  const id = React.useId();
  const noLabelId = React.useId();
  const [league, setSelectedLeague] = useState("");

  const handleChange = (event: SelectChangeEvent) => {
    setLeague(event.target.value);
    setSelectedLeague(event.target.value);
  };

  const {
    data: leaguesResponse,
    isLoading,
    isSuccess,
    isError,
  } = useQuery({
    queryKey: ["leaguesData", 106],
    queryFn: () => fetchLeagues(),
    enabled: true,
  });

  console.log("Leagues data...", leaguesResponse);

  interface League {
    idLeague: string;
    strLeague: string;
    strSport: string;
  }

  return (
    <>
      <div>
        <h1>Leagues Dropdown</h1>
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

        <FormControl sx={{ m: 1, minWidth: 120 }}>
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
        </FormControl>
      </div>
    </>
  );
}

export default LeaguesDropdown;
