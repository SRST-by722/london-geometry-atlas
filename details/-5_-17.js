// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=-8500, y=-20500
  fixtures(x,y,"fence",[
    [-220.0,482.05,-220.07,481.65]
  ])
  props(x,y,"post_box",[
    [-296.558,473.98,0]
  ])
}
