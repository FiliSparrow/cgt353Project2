/* ==========================================================================
   Star Lines — constellation data
   --------------------------------------------------------------------------
   Each star comes from real catalogue values (right ascension, declination
   and visual magnitude), projected flat so the shape matches what you see
   when you look up.
     x, y   true position (0-100), used for the card artwork
     gx, gy game position: the same shape, with very close stars nudged
            apart so every star is big enough to click or tap
     mag    visual magnitude (smaller number = brighter star)
     color  the star's real colour, from its spectral type (temperature),
            grouped into four kinds: blue, white, yellow, orange
   edges list the pairs of stars that are joined by a line.
   ========================================================================== */

const CONSTELLATIONS = {
  "orion": {
    num: "I", name: "Orion", title: "The Hunter",
    stars: [
      { name: "Betelgeuse", x: 29.3, y: 20.3, gx: 29.3, gy: 20.3, mag: 0.5, color: "orange" },
      { name: "Bellatrix", x: 59.9, y: 24.6, gx: 59.9, gy: 24.6, mag: 1.6, color: "blue" },
      { name: "Meissa", x: 49.7, y: 10.0, gx: 49.7, gy: 10.0, mag: 3.4, color: "blue" },
      { name: "Alnitak", x: 44.0, y: 58.4, gx: 41.1, gy: 60.1, mag: 1.8, color: "blue" },
      { name: "Alnilam", x: 48.6, y: 55.4, gx: 49.1, gy: 56.0, mag: 1.7, color: "blue" },
      { name: "Mintaka", x: 52.9, y: 51.8, gx: 55.3, gy: 49.5, mag: 2.2, color: "blue" },
      { name: "Saiph", x: 36.8, y: 90.0, gx: 36.8, gy: 90.0, mag: 2.1, color: "blue" },
      { name: "Rigel", x: 70.7, y: 84.0, gx: 70.7, gy: 84.0, mag: 0.1, color: "blue" }
    ],
    edges: [["Meissa", "Betelgeuse"], ["Meissa", "Bellatrix"], ["Betelgeuse", "Alnitak"], ["Bellatrix", "Mintaka"], ["Alnitak", "Alnilam"], ["Alnilam", "Mintaka"], ["Alnitak", "Saiph"], ["Mintaka", "Rigel"]]
  },
  "ursa-major": {
    num: "II", name: "Ursa Major", title: "The Great Bear",
    stars: [
      { name: "Dubhe", x: 89.1, y: 28.7, gx: 89.1, gy: 28.7, mag: 1.8, color: "orange" },
      { name: "Merak", x: 90.0, y: 47.1, gx: 90.0, gy: 47.1, mag: 2.4, color: "white" },
      { name: "Phecda", x: 64.9, y: 56.3, gx: 64.9, gy: 56.3, mag: 2.4, color: "white" },
      { name: "Megrez", x: 54.5, y: 44.9, gx: 54.5, gy: 44.9, mag: 3.3, color: "white" },
      { name: "Alioth", x: 35.8, y: 48.5, gx: 35.8, gy: 48.5, mag: 1.8, color: "white" },
      { name: "Mizar", x: 21.4, y: 52.1, gx: 21.4, gy: 52.1, mag: 2.2, color: "white" },
      { name: "Alkaid", x: 10.0, y: 71.3, gx: 10.0, gy: 71.3, mag: 1.9, color: "blue" }
    ],
    edges: [["Dubhe", "Merak"], ["Merak", "Phecda"], ["Phecda", "Megrez"], ["Megrez", "Dubhe"], ["Megrez", "Alioth"], ["Alioth", "Mizar"], ["Mizar", "Alkaid"]]
  },
  "canis-major": {
    num: "III", name: "Canis Major", title: "The Great Dog",
    stars: [
      { name: "Sirius", x: 58.9, y: 16.5, gx: 58.9, gy: 16.5, mag: -1.46, color: "white" },
      { name: "Mirzam", x: 87.0, y: 23.3, gx: 87.0, gy: 23.3, mag: 2.0, color: "blue" },
      { name: "Muliphein", x: 35.6, y: 10.5, gx: 35.6, gy: 10.5, mag: 4.1, color: "blue" },
      { name: "Wezen", x: 29.7, y: 69.4, gx: 29.7, gy: 69.4, mag: 1.8, color: "yellow" },
      { name: "Adhara", x: 42.0, y: 83.5, gx: 42.0, gy: 83.5, mag: 1.5, color: "blue" },
      { name: "Aludra", x: 10.0, y: 85.3, gx: 10.0, gy: 85.3, mag: 2.5, color: "blue" },
      { name: "Furud", x: 90.0, y: 89.5, gx: 90.0, gy: 89.5, mag: 3.0, color: "blue" }
    ],
    edges: [["Mirzam", "Sirius"], ["Sirius", "Muliphein"], ["Sirius", "Wezen"], ["Wezen", "Adhara"], ["Adhara", "Furud"], ["Wezen", "Aludra"]]
  },
  "capricornus": {
    num: "IV", name: "Capricornus", title: "The Sea-Goat",
    stars: [
      { name: "Algedi", x: 90.0, y: 22.7, gx: 90.0, gy: 22.7, mag: 3.6, color: "yellow" },
      { name: "Dabih", x: 87.3, y: 31.2, gx: 87.3, gy: 31.2, mag: 3.1, color: "yellow" },
      { name: "Psi Capricorni", x: 64.8, y: 71.0, gx: 65.1, gy: 70.7, mag: 4.1, color: "white" },
      { name: "Omega Capricorni", x: 59.6, y: 77.3, gx: 59.3, gy: 77.6, mag: 4.1, color: "orange" },
      { name: "Zeta Capricorni", x: 28.3, y: 60.2, gx: 28.3, gy: 60.2, mag: 3.7, color: "yellow" },
      { name: "Deneb Algedi", x: 10.0, y: 36.3, gx: 8.8, gy: 35.9, mag: 2.8, color: "white" },
      { name: "Nashira", x: 16.3, y: 38.3, gx: 17.5, gy: 38.7, mag: 3.7, color: "white" },
      { name: "Iota Capricorni", x: 32.3, y: 39.0, gx: 32.3, gy: 39.0, mag: 4.3, color: "yellow" },
      { name: "Theta Capricorni", x: 46.9, y: 40.5, gx: 46.9, gy: 40.5, mag: 4.1, color: "white" }
    ],
    edges: [["Algedi", "Dabih"], ["Dabih", "Psi Capricorni"], ["Psi Capricorni", "Omega Capricorni"], ["Omega Capricorni", "Zeta Capricorni"], ["Zeta Capricorni", "Deneb Algedi"], ["Deneb Algedi", "Nashira"], ["Nashira", "Iota Capricorni"], ["Iota Capricorni", "Theta Capricorni"], ["Theta Capricorni", "Algedi"]]
  },
  "ophiuchus": {
    num: "V", name: "Ophiuchus", title: "The Serpent Bearer",
    stars: [
      { name: "Rasalhague", x: 24.5, y: 10.0, gx: 24.5, gy: 10.0, mag: 2.1, color: "white" },
      { name: "Cebalrai", x: 18.5, y: 32.6, gx: 18.5, gy: 32.6, mag: 2.8, color: "orange" },
      { name: "Sabik", x: 41.9, y: 90.0, gx: 41.9, gy: 90.0, mag: 2.4, color: "white" },
      { name: "Zeta Ophiuchi", x: 65.4, y: 75.4, gx: 65.4, gy: 75.4, mag: 2.6, color: "blue" },
      { name: "Yed Posterior", x: 78.7, y: 58.8, gx: 76.9, gy: 60.6, mag: 3.2, color: "yellow" },
      { name: "Yed Prior", x: 81.5, y: 56.0, gx: 83.3, gy: 54.2, mag: 2.7, color: "orange" },
      { name: "Marfik", x: 69.8, y: 39.9, gx: 69.8, gy: 39.9, mag: 3.8, color: "white" },
      { name: "Kappa Ophiuchi", x: 50.9, y: 19.0, gx: 50.9, gy: 19.0, mag: 3.2, color: "orange" }
    ],
    edges: [["Rasalhague", "Cebalrai"], ["Cebalrai", "Sabik"], ["Sabik", "Zeta Ophiuchi"], ["Zeta Ophiuchi", "Yed Posterior"], ["Yed Posterior", "Yed Prior"], ["Yed Prior", "Marfik"], ["Marfik", "Kappa Ophiuchi"], ["Kappa Ophiuchi", "Rasalhague"]]
  },
  "hydra": {
    num: "VI", name: "Hydra", title: "The Water Snake",
    stars: [
      { name: "Ashlesha", x: 90.0, y: 30.7, gx: 97.8, gy: 31.6, mag: 4.1, color: "white" },
      { name: "Epsilon Hydrae", x: 87.8, y: 30.0, gx: 83.4, gy: 23.4, mag: 3.4, color: "yellow" },
      { name: "Zeta Hydrae", x: 85.7, y: 30.5, gx: 84.8, gy: 39.1, mag: 3.1, color: "yellow" },
      { name: "Eta Hydrae", x: 88.7, y: 33.0, gx: 88.8, gy: 31.0, mag: 4.3, color: "blue" },
      { name: "Theta Hydrae", x: 81.1, y: 34.1, gx: 79.7, gy: 31.6, mag: 3.9, color: "white" },
      { name: "Iota Hydrae", x: 74.9, y: 37.5, gx: 73.4, gy: 38.0, mag: 3.9, color: "orange" },
      { name: "Alphard", x: 77.8, y: 45.0, gx: 78.5, gy: 45.4, mag: 2.0, color: "orange" },
      { name: "Upsilon Hydrae", x: 72.0, y: 51.1, gx: 73.2, gy: 52.7, mag: 4.1, color: "yellow" },
      { name: "Lambda Hydrae", x: 67.4, y: 48.6, gx: 66.3, gy: 46.1, mag: 3.6, color: "orange" },
      { name: "Mu Hydrae", x: 63.6, y: 53.1, gx: 64.6, gy: 55.2, mag: 3.8, color: "orange" },
      { name: "Nu Hydrae", x: 57.9, y: 52.4, gx: 56.3, gy: 51.7, mag: 3.1, color: "orange" },
      { name: "Xi Hydrae", x: 47.3, y: 68.0, gx: 49.1, gy: 67.3, mag: 3.5, color: "yellow" },
      { name: "Beta Hydrae", x: 42.5, y: 70.0, gx: 40.7, gy: 70.7, mag: 4.3, color: "white" },
      { name: "Gamma Hydrae", x: 21.6, y: 59.3, gx: 21.6, gy: 59.3, mag: 3.0, color: "yellow" },
      { name: "Pi Hydrae", x: 10.0, y: 62.8, gx: 10.0, gy: 62.8, mag: 3.3, color: "orange" }
    ],
    edges: [["Ashlesha", "Epsilon Hydrae"], ["Epsilon Hydrae", "Zeta Hydrae"], ["Zeta Hydrae", "Eta Hydrae"], ["Eta Hydrae", "Ashlesha"], ["Zeta Hydrae", "Theta Hydrae"], ["Theta Hydrae", "Iota Hydrae"], ["Iota Hydrae", "Alphard"], ["Alphard", "Upsilon Hydrae"], ["Upsilon Hydrae", "Lambda Hydrae"], ["Lambda Hydrae", "Mu Hydrae"], ["Mu Hydrae", "Nu Hydrae"], ["Nu Hydrae", "Xi Hydrae"], ["Xi Hydrae", "Beta Hydrae"], ["Beta Hydrae", "Gamma Hydrae"], ["Gamma Hydrae", "Pi Hydrae"]]
  }
};

/* The order cards are dealt in (easiest first, Hydra last). */
const CONSTELLATION_ORDER = ["orion", "ursa-major", "canis-major", "capricornus", "ophiuchus", "hydra"];
