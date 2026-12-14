// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=18500, y=-14500
  props(x,y,"bench",[
    [199.642,82.757,306.87],[-146.294,427.001,223.97],[274.217,99.7,342.08],[266.221,86.319,71.28],[288.074,132.717,245.06],[254.4,65.792,71.28],
    [176.028,-268.445,253.45]
  ])
  fixtures(x,y,"wall",[
    [339.34,-293.67,383.28,-295.3],[383.28,-295.3,413.15,-296.43],[413.15,-296.43,444.74,-297.96],[444.74,-297.96,480.14,-299.06],[480.14,-299.06,500.0,-300.43]
  ])
  props(x,y,"bus_stop",[
    [342.5,-310.98,355.88],[279.122,-299.436,1.62]
  ])
  props(x,y,"post_box",[
    [162.711,-298.346,0]
  ])
  props(x,y,"waste_basket",[
    [361.804,76.022,0],[178.169,-250.2,0]
  ])
}
