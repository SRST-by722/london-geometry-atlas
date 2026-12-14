// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=25500, y=-8500
  fixtures(x,y,"fence",[
    [-374.25,-80.49,-401.71,-65.01],[-401.71,-65.01,-432.7,-50.67],[-432.7,-50.67,-462.4,-46.22],[-462.4,-46.22,-474.84,-41.6],[-474.84,-41.6,-484.06,-36.54],[-484.06,-36.54,-489.3,-20.07],
    [-489.3,-20.07,-494.12,7.37],[-494.12,7.37,-496.03,45.08],[-496.03,45.08,-500.0,48.22]
  ])
  props(x,y,"bus_stop",[
    [-119.6,468.321,80.77],[-87.443,134.53,341.72]
  ])
  props(x,y,"post_box",[
    [-145.729,162.404,0]
  ])
}
