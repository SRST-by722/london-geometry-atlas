// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=15500, y=14500
  props(x,y,"bench",[
    [-292.354,-219.991,271.65]
  ])
  props(x,y,"bicycle_stand",[
    [-338.853,-245.561,267.62],[90.893,-173.56,205.26],[-312.912,-261.981,268.01],[-406.0,-260.857,121.75]
  ])
  trees(x,y,[
    [-360.215,-286.672,13.14,3.61],[-302.324,-251.45,9.25,2.54],[-321.109,-233.172,8.5,2.34],[-305.054,-221.238,16.18,4.45]
  ])
  props(x,y,"waste_basket",[
    [-362.751,-301.533,0]
  ])
}
