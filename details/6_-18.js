// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=2500, y=-21500
  fixtures(x,y,"fence",[
    [353.3,302.06,358.29,284.61],[398.65,223.01,413.77,201.66],[418.45,195.05,439.37,165.51],[445.12,148.29,438.8,157.5],[353.51,293.65,350.14,307.83]
  ])
  fixtures(x,y,"hedge",[
    [499.44,13.56,500.0,15.0]
  ])
  props(x,y,"bus_stop",[
    [376.744,452.835,196.5],[338.656,429.224,196.5],[498.982,179.779,300.95]
  ])
  props(x,y,"post_box",[
    [377.485,440.445,0]
  ])
}
