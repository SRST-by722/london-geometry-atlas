// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=-19500, y=6500
  props(x,y,"bench",[
    [-50.377,257.794,357.0]
  ])
  fixtures(x,y,"fence",[
    [379.11,157.94,389.74,143.78],[389.74,143.78,468.34,202.79],[468.34,202.79,485.86,219.55],[485.86,219.55,491.95,226.01]
  ])
  fixtures(x,y,"hedge",[
    [-27.31,55.92,-31.23,43.05]
  ])
}
