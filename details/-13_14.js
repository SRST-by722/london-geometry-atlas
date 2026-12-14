// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=-16500, y=10500
  props(x,y,"bench",[
    [285.118,-229.129,26.54],[71.952,-426.232,98.88]
  ])
  props(x,y,"bus_stop",[
    [-496.19,421.711,70.52]
  ])
  props(x,y,"post_box",[
    [-168.547,270.773,0]
  ])
}
