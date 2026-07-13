import React from 'react';
import { Box, Typography, List, ListItem } from '@mui/material';

export default function HomePage() {
  return (
    <Box 
      sx={{ 
        color: '#ffffff', 
        maxWidth: '800px', 
        mx: 'auto', 
        mt: 6, 
        p: 4, 
        borderLeft: '3px solid #45f3ff', 
        background: 'rgba(31, 40, 51, 0.3)',
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)'
      }}
    >
      <Typography variant="h4" gutterBottom sx={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 'bold' }}>
        Traveller TTRPG Solar System Homebrew
      </Typography>
      <Typography variant="body1" sx={{ fontFamily: "'Chivo Mono', monospace", color: '#95a5a6', lineHeight: 1.8 }}>
        This is a collection of homebrew resources for my single-solar system sandbox homebrew set in the near future (100 to 200 years from now) 
        in a early space-faring society based from Earth. Whether you are a GM or a traveller, I hope the resources here will be useful to you as 
        ideas for your campaign setting. 
        
        My ideas are inspired by the Expanse, Cowboy Bebop and Firefly. 
      </Typography>
       <Typography variant="body1" sx={{ fontFamily: "'Chivo Mono', monospace", color: '#95a5a6', lineHeight: 1.8, marginTop: 5}}>
        In Locations of Interest, I have compiled a list of real solar system locations with real facts about those celestial objects, like rotational periods and size. 
        By clicking on the card, you can access a modal that displays the homebrew aspects of the location, including: 
        <List>
          <ListItem variant="p1" sx={{ fontFamily: "'Chivo Mono', monospace", color: '#95a5a6', lineHeight: 1.8}}> 
            - NPC's that live or frequent there
          </ListItem>
          <ListItem variant="p1" sx={{ fontFamily: "'Chivo Mono', monospace", color: '#95a5a6', lineHeight: 1.8}}> 
            - Random or reccuring missions for that location
          </ListItem>
          <ListItem variant="p1" sx={{ fontFamily: "'Chivo Mono', monospace", color: '#95a5a6', lineHeight: 1.8}}> 
            - Political and cultural features 
          </ListItem>
        </List>
      </Typography>
        <Typography variant="body1" sx={{ fontFamily: "'Chivo Mono', monospace", color: '#95a5a6', lineHeight: 1.8, marginTop: 5}}>
        On the Travel Calculator page, I have created a calculator that takes the distance in kilometers and the amount of G-force you want to experience
        and calculates the time it would take to get from point A to point B using constant acceleration thrust - when the spaceship constantly accelerates until the midpoint, fips directions, and 
        accelerates again to decrease the velocity and slow the ship. 
      </Typography>
    </Box>
  );
}