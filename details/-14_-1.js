// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=-17500, y=-4500
  fixtures(x,y,"fence",[
    [-328.58,-366.85,-328.52,-398.19],[-328.52,-398.19,-327.41,-404.34],[-327.41,-404.34,-325.8,-411.49],[-325.8,-411.49,-322.94,-416.98],[-322.94,-416.98,-299.59,-452.05],[-299.59,-452.05,-286.03,-455.21],
    [-286.03,-455.21,-254.0,-499.58],[-254.0,-499.58,-254.33,-500.0]
  ])
  fixtures(x,y,"retaining_wall",[
    [-272.57,98.91,-270.94,99.13],[-270.94,99.13,-270.49,95.87],[-270.49,95.87,-272.11,95.63],[-272.11,95.63,-272.57,98.91]
  ])
  props(x,y,"street_lamp",[
    [-31.588,235.64,0],[-10.69,254.241,0],[400.272,314.12,0]
  ])
}
