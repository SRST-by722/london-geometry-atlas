// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=6500, y=19500
  fixtures(x,y,"hedge",[
    [-500.0,-461.09,-380.41,-463.9],[213.53,241.3,239.49,239.27]
  ])
  props(x,y,"bus_stop",[
    [53.386,260.623,79.93],[-66.816,247.243,354.26],[304.368,-57.238,195.39],[213.067,225.446,354.76],[181.167,-150.413,16.11],[394.464,232.749,354.72],
    [406.735,203.405,304.77],[401.379,-86.961,14.66]
  ])
}
