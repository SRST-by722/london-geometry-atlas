// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=34500, y=3500
  fixtures(x,y,"hedge",[
    [343.17,500.0,318.11,490.58],[-421.61,500.0,-500.0,472.82],[-172.54,255.93,-500.0,185.89],[220.88,119.15,206.26,187.34],[206.26,187.34,3.18,150.53]
  ])
  props(x,y,"bus_stop",[
    [6.278,48.197,111.15],[22.47,23.763,110.1],[-82.501,292.867,108.56],[-111.291,407.147,110.7]
  ])
  props(x,y,"post_box",[
    [-99.671,384.828,0]
  ])
}
