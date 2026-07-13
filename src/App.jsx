import React, { useState } from 'react';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';

//navigation bar
import AppBar from '@mui/material/AppBar';
import Typography from '@mui/material/Typography';
import Menu from '@mui/material/Menu';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';


import './App.css'
import { planets, moons, PlanetCard, MoonCard } from './components/dataCards.jsx'
import Calculator from './pages/calculator.jsx';
import LocationsPage from './pages/locations.jsx';
import HomePage from './pages/home.jsx';

//homepage and controls the navigation between pages
function App() {

  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState("dashboard"); //default to home page

  const [anchorElNav, setAnchorElNav] = React.useState(null);
  const [anchorElUser, setAnchorElUser] = React.useState(null);

  const handleLink = () => {
    window.open("https://travellertoolsdemo.azurewebsites.net/", "_blank");
  };

  return (
    <>
     <AppBar
     position="static"
      sx={{ 
      // Pitch-black terminal console color background
      backgroundColor: '#0b0c10', 
      // Rigid panel separation line across the bottom screen edge
      borderBottom: '2px solid #394454', 
      boxShadow: '0 4px 20px rgba(0, 0, 0, 0.7)',
      py: 0.5
      }} >
      <Container maxWidth="xl">
        <Toolbar
          sx={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          px: { xs: 0, sm: 2 } // Trims edges for structured geometric grid layout
          }}>

         {/*Title here inside typography */}
          <Typography 
            variant="h6" 
            component="div" 
            sx={{ 
              fontFamily: "'Space Grotesk', sans-serif", 
              fontWeight: 700, 
              letterSpacing: '2px', 
              color: '#ffffff',
              textTransform: 'uppercase',
              width: '120px',
            }}
          >
            {currentPage === "dashboard" ? "HOME" : currentPage === "locations" ? "LOCATIONS" : "CALCULATOR"}
             <span style={{ color: '#45f3ff', fontSize: '0.8rem' }}></span>
          </Typography>

          {/*Navigation pages */}
          <Box>
              <Button 
              variant={currentPage == "dashboard" ? "contained" : "outlined"}
              onClick={() => setCurrentPage("dashboard")}
              sx={{ 
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: '0.75rem',
              fontWeight: 'bold',
              letterSpacing: '1.5px',
              color: '#c5a880', // Classic Apollo Parchment
              borderColor: '#c5a880',
              borderRadius: '2px',
              px: 2,
              transition: 'all 0.2s ease-in-out',
              '&:hover': { 
                backgroundColor: '#c5a880', 
                color: '#0b0c10',
                borderColor: '#c5a880',
                boxShadow: '0 0 10px rgba(197, 168, 128, 0.4)'
              }
            }}> Home </Button>

            <Button 
            variant={currentPage == "locations" ? "contained" : "outlined"}
            onClick={() => setCurrentPage("locations")}
              sx={{ 
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: '0.75rem',
              fontWeight: 'bold',
              letterSpacing: '1.5px',
              color: '#c5a880', // Classic Apollo Parchment
              borderColor: '#c5a880',
              borderRadius: '2px',
              px: 2,
              transition: 'all 0.2s ease-in-out',
              '&:hover': { 
                backgroundColor: '#c5a880', 
                color: '#0b0c10',
                borderColor: '#c5a880',
                boxShadow: '0 0 10px rgba(197, 168, 128, 0.4)'
              }
            }}> Locations of Interest </Button>

            <Button 
            variant={currentPage == "calculator" ? "contained" : "outlined"}
            onClick={() => setCurrentPage("calculator")}
              sx={{ 
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: '0.75rem',
              fontWeight: 'bold',
              letterSpacing: '1.5px',
              color: '#c5a880', // Classic Apollo Parchment
              borderColor: '#c5a880',
              borderRadius: '2px',
              px: 2,
              transition: 'all 0.2s ease-in-out',
              '&:hover': { 
                backgroundColor: '#c5a880', 
                color: '#0b0c10',
                borderColor: '#c5a880',
                boxShadow: '0 0 10px rgba(197, 168, 128, 0.4)'
              }
            }}> Travel Calculator </Button>

            <Button variant="outlined" onClick={handleLink}
              sx={{ 
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: '0.75rem',
              fontWeight: 'bold',
              letterSpacing: '1.5px',
              color: '#c5a880', // Classic Apollo Parchment
              borderColor: '#c5a880',
              borderRadius: '2px',
              px: 2,
              transition: 'all 0.2s ease-in-out',
              '&:hover': { 
                backgroundColor: '#c5a880', 
                color: '#0b0c10',
                borderColor: '#c5a880',
                boxShadow: '0 0 10px rgba(197, 168, 128, 0.4)'
              }
            }}> Visit Traveller Tools </Button>
          </Box>
        </Toolbar>
      </Container>
     </AppBar>
     <Container maxWidth="xl" sx={{ mt: 4, mb: 4 }}>
        
        {currentPage === "dashboard" && <HomePage />}

        {currentPage === "locations" && (<LocationsPage />)}

        {currentPage === "calculator" && <Calculator />}
      </Container>
    </>
  )
}

export default App

