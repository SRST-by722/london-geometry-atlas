// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=-10500, y=11500
  props(x,y,"bicycle_stand",[
    [15.83,-97.044,101.95],[-77.945,120.775,0]
  ])
  props(x,y,"bus_stop",[
    [-370.93,-50.746,20.77],[-328.491,-61.744,201.79],[383.231,43.597,358.07],[379.76,26.933,180.76],[112.224,37.074,4.09],[171.07,21.077,182.53],
    [-465.855,-425.826,279.9],[-446.759,-460.969,285.48]
  ])
  props(x,y,"post_box",[
    [46.816,-200.871,0],[277.178,-435.856,0],[-316.497,-263.633,0]
  ])
  props(x,y,"traffic_signal",[
    [-284.908,-37.721,199.58],[-292.004,-27.135,29.92]
  ])
  trees(x,y,[
    [-429.056,113.718,8.5,2.34],[-446.329,106.092,8.5,2.34]
  ])
}
