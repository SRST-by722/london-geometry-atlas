// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=15500, y=-22500
  fixtures(x,y,"hedge",[
    [-167.16,-500.0,-127.84,-443.49],[-328.43,-497.94,-324.63,-500.0]
  ])
  props(x,y,"bus_stop",[
    [-19.531,300.923,250.61],[-57.425,428.495,38.54],[474.32,471.71,334.5],[402.344,493.061,334.29],[-178.416,-13.098,147.39],[-147.632,241.022,71.43],
    [-57.952,390.992,308.44]
  ])
  props(x,y,"post_box",[
    [223.352,336.078,0],[-187.063,76.948,0]
  ])
}
