import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Grid, Paper, Typography } from '@mui/material';
import MatchesPerYearChart from '../components/MatchesPerYearChart';
import StackedWinsChart from '../components/StackedWinsChart';
import { endpoints } from '../api';

const Landing = () => {
  const [matchesData, setMatchesData] = useState([]);
  const [winsData, setWinsData] = useState({ seasons: [], teams: [], data: [] });

  useEffect(() => {
    axios.get(endpoints.matchesPerYear()).then(r => setMatchesData(r.data)).catch(e => console.error(e));
    axios.get(endpoints.winsPerSeason()).then(r => setWinsData(r.data)).catch(e => console.error(e));
  }, []);

  return (
    <Grid container spacing={2}>
      <Grid item xs={12} md={6} width={400}>
        <Paper className="chart-paper">
          <Typography variant="h6">Matches per Year</Typography>
          <MatchesPerYearChart data={matchesData} />
        </Paper>
      </Grid>

      <Grid item xs={12} md={6}>
        <Paper className="chart-paper">
          <Typography variant="h6">Stacked: Matches Won by Teams (per Season)</Typography>
          <StackedWinsChart data={winsData} />
        </Paper>
      </Grid>
    </Grid>
  );
}

export default Landing;