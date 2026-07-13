import React, { useState } from 'react';

// 1. Data arrays stay exactly the same
export const planets = [
  { name: "Mercury", type: "Planet", surface: "Terrestrial", moons: 0, day_length: 1408, image: "https://assets.science.nasa.gov/dynamicimage/assets/science/psd/solar-system/mercury/images/messenger_high_resolution_view_of_mercury_pia_13840.jpg" },
  { name: "Venus", type: "Planet", surface: "Terrestrial", moons: 0, day_length: 5832, image: "https://assets.science.nasa.gov/dynamicimage/assets/science/cds/general/images/pia00271/PIA00271~large.jpg" },
  { name: "Earth", type: "Planet", surface: "Terrestrial", moons: 1, day_length: 24, image: "https://www.nasa.gov/wp-content/uploads/2023/03/187_1003705_americas_dxm.png" },
  { name: "Mars", type: "Planet", surface: "Terrestrial", moons: 2, day_length: 25, image: "https://images-assets.nasa.gov/image/PIA02653/PIA02653~large.jpg" },
  { name: "Jupiter", type: "Planet", surface: "Gas Giant", moons: 95, day_length: 10, image: "https://images-assets.nasa.gov/image/hubble-captures-vivid-auroras-in-jupiters-atmosphere_28000029525_o/hubble-captures-vivid-auroras-in-jupiters-atmosphere_28000029525_o~large.jpg" },
  { name: "Saturn", type: "Planet", surface: "Gas Giant", moons: 146, day_length: 11, image: "https://assets.science.nasa.gov/dynamicimage/assets/science/psd/photojournal/pia/pia05/pia05389/jpeg/PIA05389.jpg" },
  { name: "Uranus", type: "Planet", surface: "Ice Giant", moons: 28, day_length: 17, image: "https://images-assets.nasa.gov/image/PIA18182/PIA18182~orig.jpg" },
  { name: "Neptune", type: "Planet", surface: "Ice Giant", moons: 16, day_length: 16, image: "https://images-assets.nasa.gov/image/PIA01492/PIA01492~large.jpg" },
];

export const moons = [
  { name: "Phobos", type: "Moon", parent_planet: "Mars", surface: "Rock", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/Phobos_colour_2008.jpg/330px-Phobos_colour_2008.jpg" },
  { name: "Deimos", type: "Moon", parent_planet: "Mars", surface: "Rock", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/86/NASA-Deimos-MarsMoon-20090221.jpg/330px-NASA-Deimos-MarsMoon-20090221.jpg" },
  { name: "Ganymede", type: "Moon", parent_planet: "Jupiter", surface: "Ice and Rock", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/21/Ganymede_-_Perijove_34_Composite.png/330px-Ganymede_-_Perijove_34_Composite.png" },
  { name: "Callisto", type: "Moon", parent_planet: "Jupiter", surface: "Rock", image: "https://www.go-astronomy.com/images/moons/jupiter-moon-callisto.jpg" },
  { name: "Io", type: "Moon", parent_planet: "Jupiter", surface: "Volcanic", image: "https://assets.science.nasa.gov/dynamicimage/assets/science/psd/solar/2023/09/p/i/a/0/PIA02308.jpg?w=2796&h=2796&fit=clip&crop=faces%2Cfocalpoint" },
  { name: "Europa", type: "Moon", parent_planet: "Jupiter", surface: "Ice", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b3/Europa_-_Perijove_45_%28cropped%29.png/330px-Europa_-_Perijove_45_%28cropped%29.png" },
  { name: "Titan", type: "Moon", parent_planet: "Saturn", surface: "Ice and Rock", image: "https://upload.wikimedia.org/wikipedia/commons/f/fe/Titan_in_true_color_by_Kevin_M._Gill.jpg" },
  { name: "Rhea", type: "Moon", parent_planet: "Saturn", surface: "Rock", image: "https://www.go-astronomy.com/images/moons/saturn-moon-rhea.jpg" },
  { name: "Iapetus", type: "Moon", parent_planet: "Saturn", surface: "Rock", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/49/Iapetus_as_seen_by_Cassini_True_Color.png/330px-Iapetus_as_seen_by_Cassini_True_Color.png" },
  { name: "Dione", type: "Moon", parent_planet: "Saturn", surface: "Rock", image: "https://www.go-astronomy.com/images/moons/saturn-moon-dione.jpg" },
  { name: "Tethys", type: "Moon", parent_planet: "Saturn", surface: "Rock", image: "https://www.go-astronomy.com/images/moons/saturn-moon-tethys.jpg" },
  { name: "Enceladus", type: "Moon", parent_planet: "Saturn", surface: "Rock", image: "https://www.go-astronomy.com/images/moons/saturn-moon-enceladus.jpg" },
  { name: "Mimas", type: "Moon", parent_planet: "Saturn", surface: "Rock", image: "https://www.go-astronomy.com/images/moons/saturn-moon-mimas.jpg" },
  { name: "Hyperion", type: "Moon", parent_planet: "Saturn", surface: "Rock", image: "https://www.go-astronomy.com/images/moons/saturn-moon-hyperion.jpg" },
  { name: "Phoebe", type: "Moon", parent_planet: "Saturn", surface: "Rock", image: "https://www.go-astronomy.com/images/moons/saturn-moon-phoebe.jpg" },
  { name: "Titania", type: "Moon", parent_planet: "Uranus", surface: "Rock", image: "https://www.go-astronomy.com/images/moons/uranus-moon-titania.jpg" },
  { name: "Oberon", type: "Moon", parent_planet: "Uranus", surface: "Rock", image: "https://www.go-astronomy.com/images/moons/uranus-moon-oberon.jpg" },
  { name: "Umbriel", type: "Moon", parent_planet: "Uranus", surface: "Rock", image: "https://www.go-astronomy.com/images/moons/uranus-moon-umbriel.jpg" },
  { name: "Ariel", type: "Moon", parent_planet: "Uranus", surface: "Ice and Rock", image: "https://www.go-astronomy.com/images/moons/uranus-moon-ariel.jpg" },
  { name: "Miranda", type: "Moon", parent_planet: "Uranus", surface: "Ice and Rock", image: "https://www.go-astronomy.com/images/moons/uranus-moon-miranda.jpg" },
  { name: "Triton", type: "Moon", parent_planet: "Neptune", surface: "Cryovolcanic", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/65/Triton_True_Color.png/960px-Triton_True_Color.png" },
  { name: "Proteus", type: "Moon", parent_planet: "Neptune", surface: "Ice and Rock", image: "https://www.go-astronomy.com/images/moons/neptune-moon-proteus.jpg" },
];

export const PlanetCard = ({ planet }) => (
  <div className="card planet-card">
    <h2>{planet.name}</h2>
    <img src={planet.image} alt={`${planet.name} image`} />
    <p className="type">Type: <span>{planet.type}</span></p>
    <p className="surface">Surface: <span>{planet.surface}</span></p>
    <p className="moons">Moons: <span>{planet.moons}</span></p>
    <p className="day_length">Day Length: <span>{planet.day_length} hrs</span></p>
  </div>
);

export const MoonCard = ({ moon }) => (
  <div className="card moon-card">
    <h2>{moon.name}</h2>
    <img src={moon.image} alt={`${moon.name} image`} />
    <p className="type">Type: <span>{moon.type}</span></p>
    <p className="parent_planet">Parent Planet: <span>{moon.parent_planet}</span></p>
    <p className="surface">Surface: <span>{moon.surface}</span></p>
  </div>
);


