// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=-16500, y=11500
  props(x,y,"bicycle_stand",[
    [-225.994,366.224,311.86],[237.704,-49.21,222.74]
  ])
  fixtures(x,y,"fence",[
    [498.27,228.81,500.0,224.38]
  ])
  fixtures(x,y,"hedge",[
    [398.09,147.84,376.69,181.89],[376.69,181.89,377.53,189.35],[377.53,189.35,381.09,191.64],[381.09,191.64,385.0,193.43],[393.77,197.22,407.67,203.89]
  ])
  props(x,y,"bus_stop",[
    [-50.909,-55.343,347.31],[-21.282,-74.891,346.9],[-154.191,-42.197,40.03],[-168.228,-75.949,50.65],[295.816,291.773,301.52],[69.313,480.048,313.03],
    [-414.077,-355.65,53.84],[-417.382,-394.311,69.31],[431.863,220.952,209.69],[498.823,-18.274,123.65],[270.144,-7.576,222.97],[224.38,-69.704,222.74]
  ])
  props(x,y,"traffic_signal",[
    [358.12,186.242,121.03]
  ])
  trees(x,y,[
    [-171.194,355.626,7.71,2.12],[-188.121,330.757,8.5,2.34],[-163.808,317.566,8.5,2.34]
  ])
}
