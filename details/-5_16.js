// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=-8500, y=12500
  props(x,y,"bench",[
    [-318.709,320.543,263.77],[-486.608,401.339,212.37]
  ])
  props(x,y,"bollard",[
    [497.285,-335.173,0]
  ])
  props(x,y,"bus_stop",[
    [97.27,-344.123,31.4],[20.228,-403.39,26.28],[-210.765,-472.82,16.18],[376.501,-198.651,356.82],[474.51,241.718,312.8]
  ])
  props(x,y,"post_box",[
    [-132.601,-445.068,0],[-495.949,-228.206,0],[395.133,-384.699,0]
  ])
}
