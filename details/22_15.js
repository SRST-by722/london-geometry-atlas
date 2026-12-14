// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=18500, y=11500
  props(x,y,"bench",[
    [-463.176,-297.742,252.61],[-459.975,-286.098,247.12],[-455.278,-275.3,245.61],[-412.61,-294.936,4.21]
  ])
  props(x,y,"bollard",[
    [-413.178,-214.508,0],[-399.452,-227.299,0]
  ])
  props(x,y,"bus_stop",[
    [-440.568,-326.573,5.5],[-345.996,-302.339,6.12]
  ])
  props(x,y,"post_box",[
    [-379.005,-302.417,0]
  ])
  props(x,y,"traffic_signal",[
    [-480.415,-321.352,5.95],[-492.049,-322.666,6.99]
  ])
  trees(x,y,[
    [-469.406,-275.11,8.02,2.21],[-447.85,-276.691,8.5,2.34],[-428.241,-285.029,8.5,2.34],[-424.985,-302.84,8.5,2.34],[-398.226,-298.02,8.97,2.47],[-409.471,-279.374,11.71,3.22],
    [-489.381,-281.422,15.46,4.25],[-477.304,-261.206,8.5,2.34]
  ])
}
