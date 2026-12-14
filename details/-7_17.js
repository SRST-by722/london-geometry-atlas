// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=-10500, y=13500
  props(x,y,"bench",[
    [342.032,-364.545,34.58],[424.056,-295.527,42.17],[339.282,-365.625,34.58]
  ])
  fixtures(x,y,"wall",[
    [-44.37,-476.9,-38.88,-500.0],[-83.81,-500.0,-85.61,-492.45],[-49.28,-478.07,-86.91,-486.99]
  ])
}
