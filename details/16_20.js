// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=12500, y=16500
  props(x,y,"bench",[
    [-55.721,-70.201,171.83],[-56.352,-66.182,44.86]
  ])
  fixtures(x,y,"fence",[
    [-500.0,-452.76,-497.72,-459.08],[-497.72,-459.08,-495.04,-457.6],[-495.04,-457.6,-483.37,-492.51],[-483.37,-492.51,-500.0,-493.01],[-500.0,-381.52,-496.48,-390.12],[-496.48,-390.12,-500.0,-391.61],
    [-485.5,90.17,-499.8,82.76],[-499.8,82.76,-500.0,82.77],[-98.01,433.77,-68.37,434.51],[-68.37,434.51,-64.01,431.64],[-64.01,431.64,-49.42,431.55],[-49.42,431.55,-47.47,393.3],
    [-47.47,393.3,-97.18,392.28],[-97.18,392.28,-97.22,394.18],[-97.22,394.18,-98.01,433.77]
  ])
}
