// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=-21500, y=-4500
  props(x,y,"street_lamp",[
    [131.285,164.429,0],[220.307,329.037,0],[242.791,377.027,0],[263.792,424.081,0],[284.052,472.439,0],[154.13,202.901,0],
    [197.816,284.398,0],[176.073,243.109,0]
  ])
  props(x,y,"traffic_signal",[
    [262.877,276.16,262.68],[284.287,192.047,215.43],[273.395,197.201,263.04],[250.593,272.564,314.15],[93.211,316.68,351.28],[94.701,303.211,38.41],
    [59.807,184.867,69.9],[72.723,187.149,117.63]
  ])
}
