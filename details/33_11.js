// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=29500, y=7500
  props(x,y,"bicycle_stand",[
    [-437.221,-241.29,105.67]
  ])
  props(x,y,"bus_stop",[
    [-386.627,-461.714,92.26],[-433.854,458.798,86.01],[-348.83,-384.38,192.59],[-347.34,-395.034,281.98],[-490.109,96.119,70.03],[-478.226,186.077,79.45],
    [-38.447,-384.903,179.69],[-32.044,-395.713,179.69],[-455.742,-147.904,113.24]
  ])
  props(x,y,"post_box",[
    [473.33,247.169,0],[-88.078,-380.128,0]
  ])
}
