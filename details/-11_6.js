// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=-14500, y=2500
  props(x,y,"bicycle_stand",[
    [99.444,143.237,122.0],[-388.345,497.979,23.66]
  ])
  props(x,y,"bollard",[
    [-330.524,498.513,0]
  ])
  props(x,y,"bus_stop",[
    [294.338,348.844,236.94],[174.386,116.687,130.3],[-473.015,418.608,205.36],[464.849,498.724,168.35],[243.896,335.497,49.44],[292.557,134.12,218.63],
    [425.944,27.977,131.05]
  ])
}
