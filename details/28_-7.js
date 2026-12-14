// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=24500, y=-10500
  fixtures(x,y,"fence",[
    [-500.0,-310.16,-492.12,-312.33],[-492.12,-312.33,-465.56,-320.84],[-465.56,-320.84,-440.33,-329.51],[-440.33,-329.51,-416.69,-338.17],[-416.69,-338.17,-392.89,-347.79],[-392.89,-347.79,-364.07,-360.2],
    [-364.07,-360.2,-341.08,-371.07],[-341.08,-371.07,-311.68,-385.91],[-311.68,-385.91,-290.08,-397.13]
  ])
  props(x,y,"bus_stop",[
    [-417.701,-330.151,337.49],[-353.804,-346.225,332.86]
  ])
  props(x,y,"post_box",[
    [-355.016,-341.316,0]
  ])
}
