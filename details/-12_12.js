// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=-15500, y=8500
  props(x,y,"bench",[
    [89.714,472.284,27.1]
  ])
  props(x,y,"bollard",[
    [267.001,-24.557,0]
  ])
  props(x,y,"bus_stop",[
    [-454.712,-482.436,149.68],[-401.921,-496.54,147.93]
  ])
  props(x,y,"post_box",[
    [268.207,75.987,0],[246.201,-396.976,0]
  ])
  props(x,y,"waste_basket",[
    [208.21,-80.951,0]
  ])
}
