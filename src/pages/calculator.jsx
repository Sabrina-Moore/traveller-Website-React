import React, { useState } from 'react';
import { Container, Stack, Grid, TextField, Button, Box, Typography, MenuItem, Divider } from '@mui/material';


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
                    {/* input */}
                <TextField 
                id="search"
                type="text" 
                placeholder="Enter Distance (in KM)..."
                value={distance} 
                onChange={(e) => setDistance(e.target.value)} 
                autoComplete="off"
                sx={styles.searchField}
                />
                {/* input with selections */}
                <TextField
                    select
                    id="g-force-select"
                    label="Acceleration"
                    value={acceleration}
                    onChange={(e) => setAcceleration(Number(e.target.value))}
                    size="small"
                    sx={styles.calculations} >
                        <MenuItem value={1.0} sx={styles.inputSelection}>
                        1.0 G (Earth Gravity)
                        </MenuItem>
                        <MenuItem value={1.0 / 3.0} sx={styles.inputSelection}>
                        0.33 G (1/3 of Earth's Gravity)
                        </MenuItem>
                        <MenuItem value={2.0} sx={styles.inputSelection}>
                        2.0 G (Combat Burn)
                        </MenuItem>
                </TextField>
                <Button variant="contained" sx={styles.button} onClick={runCalculation}> Compute Travel Time </Button>
            </Box>
        </Container>

        {/*Results layout */}
        {results && (
        <Box sx={{ p: 4, color: '#ffffff' }}>
          <Typography sx={styles.pageTitle}>
            Travel Time with Constant Acceleration
          </Typography>
          <Container className="calculator-panel">
            <Grid sx={styles.panel}>
                <Typography sx={styles.header}> 
                    Time to reach the target with a flip and burn
                </Typography>
                  <Divider sx={styles.panelDivider} />
                <Typography sx={styles.bodyText}>
                    Seconds: <Typography component="span" sx={styles.highlightValue}>{results.time.seconds}</Typography> seconds
                </Typography>
                <Typography sx={styles.bodyText}>
                    Minutes: <Typography component="span" sx={styles.highlightValue}>{results.time.minutes}</Typography> minutes
                </Typography>
                <Typography sx={styles.bodyText}>
                    Hours: <Typography component="span" sx={styles.highlightValue}>{results.time.hours}</Typography> hours
                </Typography>
            </Grid>
            <Grid sx={styles.panel}>
                <Typography sx={styles.header}> 
                    Maximum velocity reached at midpoint
                </Typography>
                <Divider sx={styles.panelDivider} />
                <Typography sx={styles.bodyText}>
                    Velocity: <Typography component="span" sx={styles.highlightValue}>{results.maxVelocity.mps}</Typography> m/s
                </Typography>
                <Typography sx={styles.bodyText}>
                    Velocity: <Typography component="span" sx={styles.highlightValue}>{results.maxVelocity.kmps}</Typography> km/s
                </Typography>
                <Typography sx={styles.bodyText}>
                    Velocity: <Typography component="span" sx={styles.highlightValue}>{results.maxVelocity.kmh}</Typography> km/hr
                </Typography>
                </Grid>
            </Container>
        </Box>
        )}
    </Container>
  );
}
// color pallete: '#ffaa00' and '#45f3ff', #c5a880',
const styles = {
calculations: {
    minWidth: 160,
     fontFamily: "'Chivo Mono', monospace",
    '& .MuiInputLabel-root': {
        color: '#95a5a6',
        fontFamily: "'Space Grotesk', sans-serif",
        fontSize: '0.8rem',
    '&.Mui-focused': { color: '#ffaa00' }
    },
      '& .MuiOutlinedInput-root': {
        color: '#95a5a6',
        fontFamily: "'Chivo Mono', monospace",
        fontSize: '0.8srem',
        letterSpacing: '1px',
        },
},
searchField: {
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
    }, 
    highlightValue: {
        color: '#45f3ff'
    }, 

    //text
    pageTitle: {
    fontSize: '30px',
    fontFamily: "'Space Grotesk', sans-serif",
    textTransform: 'uppercase',
    color: '#c5a880',
    },

    header: {
    fontSize: '20px',
    fontFamily: "'Space Grotesk', sans-serif",
    letterSpacing: '2px',
    textTransform: 'uppercase',
    color: '#95a5a6',
    },

    inputSelection: {
    fontFamily: "'Chivo Mono', monospace",
    fontSize: '0.85rem',
    },

    bodyText: {
    fontFamily: "'Space Grotesk', sans-serif",
    letterSpacing: '2px',
    textTransform: 'uppercase',
    },

    //organization
    panel: {
    border: '1px solid #394454',
    borderRadius: '2px',
    p: 2,
    flex: 1,
    minWidth: 260,
    position: 'relative',
    backgroundColor: 'rgba(255,255,255,0.02)',
    // corner accents, NASA-readout style
    '&::before, &::after': {
        content: '""',
        position: 'absolute',
        width: 10,
        height: 10,
        borderColor: '#45f3ff',
    },
    '&::before': {
        top: -1,
        left: -1,
        borderTop: '2px solid #45f3ff',
        borderLeft: '2px solid #45f3ff',
    },
    '&::after': {
        bottom: -1,
        right: -1,
        borderBottom: '2px solid #45f3ff',
        borderRight: '2px solid #45f3ff',
    },
    },

    panelDivider: {
    borderColor: '#394454',
    my: 1,
    },

    //other features
    button: {
    fontSize: '12px',
    color: '#c5a880',
    letterSpacing: '2px',
    textTransform: 'uppercase',
    fontFamily: "'Space Grotesk', sans-serif",
    },


}

