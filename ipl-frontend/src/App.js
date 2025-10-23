import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { AppBar, Toolbar, Button, Container, Typography } from '@mui/material';
import Landing from './pages/Landing';
import YearPage from './pages/YearPage';

function App() {
  return (
    <BrowserRouter>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" className="header-title">IPL Dashboard</Typography>
          <Button color="inherit" component={Link} to="/">Landing</Button>
          <Button color="inherit" component={Link} to="/year/2016">Year View</Button>
        </Toolbar>
      </AppBar>
      <Container maxWidth="lg" className="app-container">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/year/:year" element={<YearPage />} />
        </Routes>
      </Container>
    </BrowserRouter>
  );
}

export default App;