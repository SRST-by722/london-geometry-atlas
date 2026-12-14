// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=-9500, y=13500
  props(x,y,"bench",[
    [439.849,-368.486,47.0]
  ])
  props(x,y,"bicycle_stand",[
    [-232.136,-305.88,273.05]
  ])
  fixtures(x,y,"hedge",[
    [184.63,22.72,229.84,19.53],[229.84,19.53,231.98,57.24]
  ])
  props(x,y,"bus_stop",[
    [359.897,256.172,159.09],[308.867,260.981,159.09],[-329.084,-265.493,231.32],[-365.211,-337.828,236.02],[-159.363,-39.047,234.77],[-119.224,-4.571,334.82],
    [15.687,281.219,323.09],[36.134,286.418,231.98]
  ])
  props(x,y,"traffic_signal",[
    [114.693,395.6,48.64],[90.172,365.945,231.98],[114.416,374.839,147.16]
  ])
  trees(x,y,[
    [-235.878,-468.317,8.5,2.34],[331.136,-167.365,8.5,2.34],[249.708,-160.174,4.25,1.17]
  ])
}
