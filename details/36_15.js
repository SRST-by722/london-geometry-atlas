// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=32500, y=11500
  props(x,y,"street_lamp",[
    [-341.353,-228.723,0],[-497.127,-194.971,0],[-466.273,-168.878,0],[-440.054,-143.931,0],[-410.572,-111.949,0],[-384.09,-82.027,0]
  ])
  props(x,y,"traffic_signal",[
    [-464.735,-46.571,17.98],[-367.683,-239.098,197.3],[-345.053,-89.084,309.59],[-370.766,-260.127,139.5],[-459.718,-30.252,319.81],[-492.838,-150.254,111.13],
    [-327.814,-84.576,260.09]
  ])
}
