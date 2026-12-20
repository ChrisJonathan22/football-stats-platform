import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchLeagueStanding } from "../api/leagues";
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
      </div>
    </>
  );
}

export default LeagueStanding;
