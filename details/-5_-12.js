// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=-8500, y=-15500
  fixtures(x,y,"fence",[
    [460.33,500.0,471.79,495.7],[446.61,189.53,465.83,185.57],[465.83,185.57,500.0,167.94],[368.28,158.48,500.0,112.07],[354.15,22.85,422.56,5.25],[422.56,5.25,438.91,15.31],
    [438.91,15.31,457.49,13.44],[457.49,13.44,482.34,2.72],[347.87,-38.79,362.0,-48.93],[362.0,-48.93,377.96,-60.37],[377.96,-60.37,431.11,-77.15]
  ])
  props(x,y,"street_lamp",[
    [359.546,354.605,0],[362.45,381.088,0]
  ])
  trees(x,y,[
    [436.54,156.178,13.02,3.58],[407.813,124.819,13.57,3.73]
  ])
}
