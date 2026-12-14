// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=-2500, y=12500
  props(x,y,"bicycle_stand",[
    [-378.102,-312.965,342.23],[-276.74,-333.782,350.48]
  ])
  props(x,y,"bus_stop",[
    [-210.743,-342.075,349.75],[-267.947,-346.717,350.68],[-352.465,-445.368,285.49],[250.412,293.738,132.89],[159.783,298.569,71.13],[44.397,22.051,75.65],
    [33.131,-81.943,78.01],[-445.45,257.926,223.88],[-413.487,271.273,218.36],[-254.263,426.987,221.9],[-64.635,-380.09,348.29],[-6.606,-311.796,85.39]
  ])
  props(x,y,"post_box",[
    [-417.056,279.856,0],[156.776,361.754,0],[-295.656,-346.65,0],[-295.545,-344.312,0],[-65.051,-165.544,0],[43.164,-25.159,0]
  ])
  props(x,y,"traffic_signal",[
    [369.761,150.024,124.37],[363.248,158.529,130.05]
  ])
  trees(x,y,[
    [170.917,340.046,8.5,2.34]
  ])
  props(x,y,"waste_basket",[
    [-214.408,-343.088,0]
  ])
}
