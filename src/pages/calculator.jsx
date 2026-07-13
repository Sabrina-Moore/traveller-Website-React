import React, { useState } from 'react';
import { Container, Grid, TextField, Button, Box, Typography } from '@mui/material';
import { FormControl, InputLabel, Select, MenuItem } from '@mui/material';


export default function Calculator() {

    const [distance, setDistance] = useState('');
    const [acceleration, setAcceleration] = useState(1.0); // Default to 1G
    const [results, setResults] = useState(null);


    const runCalculation = () => {

        const km = parseFloat(distance);
        if (isNaN(km) || km <= 0) {
            alert("Please enter a valid distance greater than 0.");
            return;
        }

        const one_g = 9.80665;
        const oneThird_g = 3.27;

        let distanceMeters = distance * 1000;
        let accelerationMPS = acceleration * one_g;

        //formulas
        let tSeconds = 2 * Math.sqrt(distanceMeters / accelerationMPS);
        let vmaxMPS = Math.sqrt(accelerationMPS * distanceMeters);
    
        setResults({
      time: {
        seconds: parseFloat(tSeconds.toFixed(2)),
        minutes: parseFloat((tSeconds / 60).toFixed(2)),
        hours: parseFloat((tSeconds / 3600).toFixed(2))
      },
      maxVelocity: {
        mps: parseFloat(vmaxMPS.toFixed(2)),
        kmps: parseFloat((vmaxMPS / 1000).toFixed(2)),
        kmh: parseFloat((vmaxMPS * 3.6).toFixed(2))
      }
    });
    };


  return (
    <Container>
        <Container maxWidth="md">
            <Box 
                sx={{ 
                display: 'flex', 
                gap: 2, 
                mb: 2 }}>

                <TextField 
                id="search"
                type="text" 
                placeholder="Enter Distance (in KM)..."
                value={distance} 
                onChange={(e) => setDistance(e.target.value)} 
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
                }}
                />
                <FormControl 
                    size="small" 
                    sx={{ 
                        minWidth: 160,
                        '& .MuiInputLabel-root': {
                        color: '#95a5a6',
                        fontFamily: "'Space Grotesk', sans-serif",
                        fontSize: '0.8rem',
                        '&.Mui-focused': { color: '#ffaa00' }
                        }
                    }}>
                    <InputLabel id="g-force-label">Acceleration</InputLabel>
                    <Select
                        labelId="g-force-label"
                        id="g-force-select"
                        value={acceleration}
                        label="Vector Velocity"
                        onChange={(e) => setAcceleration(Number(e.target.value))}
                        sx={{
                        color: '#ffffff',
                        fontFamily: "'Chivo Mono', monospace",
                        fontSize: '0.8rem',
                        borderRadius: '2px',
                        '& .MuiOutlinedInput-notchedOutline': { borderColor: '#394454' },
                        '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: '#45f3ff' },
                        '&.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: '#ffaa00' },
                        '& .MuiSvgIcon-root': { color: '#c5a880' } // Custom colored dropdown arrow
                        }}
                    >
                        <MenuItem value={1.0} sx={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '0.85rem' }}>
                        1.0 G (Earth Gravity)
                        </MenuItem>
                        <MenuItem value={1.0 / 3.0} sx={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '0.85rem' }}>
                        0.33 G (1/3 of Earth's Gravity)
                        </MenuItem>
                        <MenuItem value={2.0} sx={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '0.85rem' }}>
                        2.0 G (Combat Burn)
                        </MenuItem>
                    </Select>
                </FormControl>
                <Button variant="contained" onClick={runCalculation}> Compute Travel Time </Button>
            </Box>
        </Container>

        {/*Results layout */}
        {results && (
        <Box sx={{ p: 4, color: '#ffffff' }}>
          <Typography variant="h4" sx={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            Travel Time with Constant Acceleration
          </Typography>
          <Container className="calculator-panel">
            <Grid>
                <Typography> Time to reach the target with a flip and burn
                    <Typography>
                        Seconds: <span style={{ color: '#45f3ff' }}>{results.time.seconds}</span> seconds
                    </Typography>
                    <Typography>
                        Minutes: <span style={{ color: '#45f3ff' }}>{results.time.minutes}</span> minutes
                    </Typography>
                    <Typography>
                        Hours: <span style={{ color: '#45f3ff' }}>{results.time.hours}</span> hours
                    </Typography>
                </Typography>
            </Grid>
            <Grid>
                <Typography> Maximum velocity reached at midpoint
                    <Typography>
                        Velocity: <span style={{ color: '#45f3ff' }}>{results.maxVelocity.mps}</span> m/s
                    </Typography>
                    <Typography>
                        Velocity: <span style={{ color: '#45f3ff' }}>{results.maxVelocity.kmps}</span> km/s
                    </Typography>
                    <Typography>
                        Velocity: <span style={{ color: '#45f3ff' }}>{results.maxVelocity.kmh}</span> km/hr
                    </Typography>
                </Typography>
                </Grid>
            </Container>
        </Box>
        )}
    </Container>
  );
}

