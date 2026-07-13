import React, { useState } from 'react';
import { Box, TextField, Container, Typography, Collapse } from '@mui/material';
// Import data structures and modules from your dataCards file
import { planets, moons, PlanetCard, MoonCard } from '../components/dataCards.jsx'

export default function LocationsPage () {

  const [searchQuery, setSearchQuery] = useState("");


  // search filter creating a copy of the list with only elements that pass the test
  const filteredPlanets = planets.filter(p =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.surface.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredMoons = moons.filter(m =>
    m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    m.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
    m.parent_planet.toLowerCase().includes(searchQuery.toLowerCase()) ||
    m.surface.toLowerCase().includes(searchQuery.toLowerCase())
  );

  //alternative style?
  /*const filteredMoons = moons.filter(m => {
    const query = searchQuery.toLowerCase().trim();
    if (!query) return true;
    return m.name.toLowerCase().includes(query) || (query.length > 3 && m.type.toLowerCase().includes(query));
  }); */

  return (
    <Container maxWidth="xl" sx={{ mt: 4, mb: 4 }}>
        <Box className="dashboard-container"
          >
            <Typography
              variant="h4" 
              component="div" 
              sx={{ 
                fontFamily: "'Space Grotesk', sans-serif", 
                fontWeight: 700, 
                letterSpacing: '2px', 
                color: '#ffffff',
                textTransform: 'uppercase',
                textAlign: 'center',
                marginBottom: 2,
              }} >
                Earth's Solar System
            </Typography>

          {/* Search bar */}
          <Box className="control-panel">
          <TextField
            id="search"
            type="text" 
            placeholder="Search here..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)} 
            autoComplete="off"
            sx={{ 
            width: { xs: 180, sm: 280 },
            '& .MuiOutlinedInput-root': {
              fontFamily: "'Chivo Mono', monospace",
              fontSize: '0.8rem',
              color: '#ffffff',
              borderRadius: '2px', // Sharper industrial edges
              '&:hover fieldset': { 
                borderColor: '#45f3ff', // Cyan highlight on cursor track
              },
              '&.Mui-focused fieldset': { 
                borderColor: '#ffaa00', // Warning amber highlight on entry focus
              },
            },
            '& .MuiInputLabel-root': { 
              color: '#95a5a6',
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: '0.75rem',
              letterSpacing: '1px',
              '&.Mui-focused': {
                color: '#ffaa00' // Matches label to warning amber focus
              }
            }
          }}/>
          </Box>
          <Typography
              variant="p1" 
                        component="div" 
                        sx={{ 
                          fontFamily: "'Space Grotesk', sans-serif", 
                          fontWeight: 700, 
                          letterSpacing: '2px', 
                          color: '#ffffff',
                          textTransform: 'uppercase'
                        }} >
                Explore the eight planets and their largest moons. The search bar can filter by name, classification, surface type and parent planet.
  
          </Typography>
        <Box 
          id="card-container" 
          sx={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', 
            gap: 3 
          }}
        >
          {filteredPlanets.map((planet) => (
            <PlanetCard key={planet.name} planet={planet} />
          ))}

          {filteredMoons.map((moon) => (
            <MoonCard key={moon.name} moon={moon} />
          ))}
        </Box>
        </Box>
      </Container>
  );
}