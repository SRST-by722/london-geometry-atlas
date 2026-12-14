// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=-16500, y=12500
  props(x,y,"bicycle_stand",[
    [-494.999,-225.79,2.98],[-494.999,-221.071,2.98]
  ])
  props(x,y,"bollard",[
    [-403.677,-358.962,0]
  ])
  props(x,y,"bus_stop",[
    [47.217,-478.653,315.47],[-397.122,-227.471,0.73],[-447.391,-261.212,187.28],[-246.593,-283.832,332.53],[-424.512,-228.039,0.73],[-409.268,-256.96,197.46],
    [-457.237,-228.395,0.71],[-160.641,-345.08,329.66]
  ])
  props(x,y,"traffic_signal",[
    [-26.957,-421.19,62.19]
  ])
  trees(x,y,[
    [52.053,-361.667,8.5,2.34]
  ])
}
