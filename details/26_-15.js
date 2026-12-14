// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=22500, y=-18500
  props(x,y,"bus_stop",[
    [-437.391,463.537,352.19],[-461.871,454.999,351.73]
  ])
  trees(x,y,[
    [-408.844,442.765,8.5,2.34]
  ])
}
