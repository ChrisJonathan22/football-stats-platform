import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchLeagueStanding } from "../api/leagues";
import MenuItem from "@mui/material/MenuItem";
// import type { SelectChangeEvent } from "@mui/material/Select";
// import Select from "@mui/material/Select";
import { styled } from "@mui/material/styles";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell, { tableCellClasses } from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";

const StyledTableCell = styled(TableCell)(({ theme }) => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: theme.palette.common.black,
    color: theme.palette.common.white,
  },
  [`&.${tableCellClasses.body}`]: {
    fontSize: 14,
  },
}));

const StyledTableRow = styled(TableRow)(({ theme }) => ({
  "&:nth-of-type(odd)": {
    backgroundColor: theme.palette.action.hover,
  },
  // hide last border
  "&:last-child td, &:last-child th": {
    border: 0,
  },
}));

function createData(
  idTeam: string,
  strTeam: string,
  intRank: number,
  intPlayed: number,
  intWin: number,
  intDraw: number,
  intLoss: number,
  intGoalDifference: number,
  intPoints: number,
) {
  return {
    idTeam,
    strTeam,
    intRank,
    intPlayed,
    intWin,
    intDraw,
    intLoss,
    intGoalDifference,
    intPoints,
  };
}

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
    intRank: number;
    intPlayed: number;
    intWin: number;
    intDraw: number;
    intLoss: number;
    intGoalDifference: number;
    intPoints: number;
  }

  const leagueRows = leagueStandingResponse?.map((team: Team) => {
    return createData(
      team.idTeam,
      team.strTeam,
      team.intRank,
      team.intPlayed,
      team.intWin,
      team.intDraw,
      team.intLoss,
      team.intGoalDifference,
      team.intPoints,
    );
  });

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

        <TableContainer component={Paper}>
          <Table sx={{ minWidth: 700 }} aria-label="customized table">
            <TableHead>
              <TableRow>
                <StyledTableCell>#</StyledTableCell>
                <StyledTableCell align="right">Team</StyledTableCell>
                <StyledTableCell align="right">P</StyledTableCell>
                <StyledTableCell align="right">W</StyledTableCell>
                <StyledTableCell align="right">D</StyledTableCell>
                <StyledTableCell align="right">L</StyledTableCell>
                <StyledTableCell align="right">GD</StyledTableCell>
                <StyledTableCell align="right">Pts</StyledTableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {leagueRows?.map((team: Team) => (
                <StyledTableRow key={team.idTeam}>
                  <StyledTableCell component="th" scope="row">
                    {team.intRank}
                  </StyledTableCell>
                  <StyledTableCell align="right">
                    {team.strTeam}
                  </StyledTableCell>
                  <StyledTableCell align="right">
                    {team.intPlayed}
                  </StyledTableCell>
                  <StyledTableCell align="right">{team.intWin}</StyledTableCell>
                  <StyledTableCell align="right">
                    {team.intDraw}
                  </StyledTableCell>
                  <StyledTableCell align="right">
                    {team.intLoss}
                  </StyledTableCell>
                  <StyledTableCell align="right">
                    {team.intGoalDifference}
                  </StyledTableCell>
                  <StyledTableCell align="right">
                    {team.intPoints}
                  </StyledTableCell>
                </StyledTableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        {/* {leagueStandingResponse?.map((team: Team) => {
          return (
            <p key={team.idTeam}>
              {team.strTeam} - Rank: {team.intRank}, Played: {team.intPlayed},
              Wins: {team.intWin}, Draws: {team.intDraw}, Losses: {team.intLoss}
              , Goal Difference: {team.intGoalDifference}, Points:{" "}
              {team.intPoints}
            </p>
          );
        })} */}
      </div>
    </>
  );
}

export default LeagueStanding;
