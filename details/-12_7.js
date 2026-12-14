// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=-15500, y=3500
  props(x,y,"bicycle_stand",[
    [-211.947,-314.214,308.6]
  ])
  props(x,y,"bollard",[
    [-379.368,-385.926,0],[-349.907,-346.964,0]
  ])
  props(x,y,"bus_stop",[
    [-59.741,-495.275,142.1],[-352.886,-125.105,307.51],[-329.952,-132.341,307.51],[-117.444,-235.767,214.02],[-209.889,-307.98,308.6],[59.206,-257.909,130.28],
    [-137.947,-448.454,319.51]
  ])
  props(x,y,"post_box",[
    [-259.104,-457.393,0]
  ])
}
