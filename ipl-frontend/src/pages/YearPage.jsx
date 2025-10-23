import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { Grid, Paper, Typography, TextField, Button } from '@mui/material';
import ExtraRunsChart from '../components/ExtraRunsChart';
import TopEconomyChart from '../components/TopEconomyChart';
import PlayedVsWonChart from '../components/PlayedVsWonChart';
import { endpoints } from '../api';

const YearPage = () => {
  const params = useParams();
  const defaultYear = params.year || '2016';
  const [year, setYear] = useState(defaultYear);
  const [extraRuns, setExtraRuns] = useState([]);
  const [topEconomy, setTopEconomy] = useState([]);
  const [playedVsWon, setPlayedVsWon] = useState([]);

  const fetchAll = (y) => {
    axios.get(endpoints.extraRuns(y)).then(r => setExtraRuns(r.data)).catch(e => { console.error(e); setExtraRuns([]); });
    axios.get(endpoints.topEconomy(y)).then(r => setTopEconomy(r.data)).catch(e => { console.error(e); setTopEconomy([]); });
    axios.get(endpoints.playedVsWon(y)).then(r => setPlayedVsWon(r.data)).catch(e => { console.error(e); setPlayedVsWon([]); });
  }

  useEffect(() => { fetchAll(year); }, [year]);

  return (
    <div>
      <Paper sx={{ p: 2, mb: 2 }}>
        <Typography variant="h6">Year View</Typography>
        <div style={{ display: 'flex', gap: 8, marginTop: 8, flexWrap: 'wrap' }}>
          <TextField label="Year (YYYY)" value={year} onChange={e => setYear(e.target.value)} />
          <Button variant="contained" onClick={() => fetchAll(year)}>Load</Button>
        </div>
      </Paper>

      <Grid>
        <Grid item xs={12} md={6}>
          <Paper className="chart-paper" sx={{ p: 2 }}>
            <Typography variant="h6">Extra Runs Conceded per Team ({year})</Typography>
            <ExtraRunsChart data={extraRuns} />
          </Paper>
        </Grid>

        <Grid item xs={12} md={6}>
          <Paper className="chart-paper" sx={{ p: 2 }}>
            <Typography variant="h6">Top Economical Bowlers ({year})</Typography>
            <TopEconomyChart data={topEconomy} />
          </Paper>
        </Grid>

        <Grid item xs={12}>
          <Paper className="chart-paper" sx={{ p: 2 }}>
            <Typography variant="h6">Matches Played vs Won ({year})</Typography>
            <PlayedVsWonChart data={playedVsWon} />
          </Paper>
        </Grid>
      </Grid>
    </div>
  );
}

export default YearPage;
