// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=-20500, y=11500
  props(x,y,"bench",[
    [-163.811,101.561,245.41],[-164.074,100.226,252.49],[6.444,-264.079,66.6]
  ])
  fixtures(x,y,"fence",[
    [500.0,279.99,488.12,283.29],[500.0,344.72,437.94,358.63],[437.94,358.63,440.92,368.38],[487.95,284.45,500.0,281.11]
  ])
  fixtures(x,y,"hedge",[
    [412.21,-500.0,354.19,-474.18],[354.19,-474.18,253.26,-429.28],[253.26,-429.28,192.86,-402.4],[192.86,-402.4,127.55,-381.35],[127.55,-381.35,79.49,-357.19],[79.49,-357.19,31.28,-315.34],
    [31.28,-315.34,3.04,-285.3],[3.04,-285.3,-6.63,-268.61],[-6.63,-268.61,-13.14,-250.25],[-13.14,-250.25,-19.64,-231.9]
  ])
  props(x,y,"bus_stop",[
    [10.269,-250.698,343.89],[258.099,-417.955,155.94]
  ])
  props(x,y,"post_box",[
    [-86.471,-143.364,0]
  ])
  props(x,y,"street_lamp",[
    [9.437,-260.839,0]
  ])
  props(x,y,"traffic_signal",[
    [-142.56,-70.216,336.78]
  ])
  trees(x,y,[
    [301.73,-187.368,8.5,2.34],[311.056,-179.598,8.5,2.34]
  ])
}
