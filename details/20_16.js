// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=16500, y=12500
  props(x,y,"bench",[
    [-335.102,268.668,354.89],[-315.196,312.217,240.04]
  ])
  props(x,y,"bicycle_stand",[
    [-13.889,-86.174,320.48]
  ])
  fixtures(x,y,"fence",[
    [426.09,-198.05,425.49,-195.97],[429.22,-195.1,429.66,-196.9],[429.66,-196.9,432.78,-196.01],[432.78,-196.01,433.71,-195.65]
  ])
  fixtures(x,y,"wall",[
    [432.78,-196.01,432.33,-194.37]
  ])
  props(x,y,"bus_stop",[
    [451.43,-326.301,27.48],[472.806,-330.086,27.48]
  ])
  props(x,y,"post_box",[
    [482.797,-222.484,0],[-331.395,-194.933,0],[-7.667,-377.541,0]
  ])
  trees(x,y,[
    [-475.591,-293.339,8.5,2.34]
  ])
}
