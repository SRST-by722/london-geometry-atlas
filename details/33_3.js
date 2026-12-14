// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=29500, y=-500
  props(x,y,"bollard",[
    [2.898,481.399,0],[119.274,46.139,0],[113.17,91.825,0],[97.823,148.253,0],[117.909,71.409,0]
  ])
  props(x,y,"bus_stop",[
    [-60.217,488.846,356.68],[-62.593,477.992,356.68]
  ])
}
