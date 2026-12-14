// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=-14500, y=3500
  props(x,y,"bicycle_stand",[
    [292.737,-312.277,265.78],[300.269,-271.089,266.65]
  ])
  props(x,y,"bus_stop",[
    [394.286,-498.838,168.35],[71.313,-394.453,164.04],[86.501,-411.407,164.04],[-231.262,-460.176,204.28],[-202.971,-461.813,204.28]
  ])
  props(x,y,"cycle_hire_dock",[
    [8.552,-342.912,54.58]
  ])
  props(x,y,"post_box",[
    [292.994,-304.674,0]
  ])
}
