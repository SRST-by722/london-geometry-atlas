// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=2500, y=-20500
  props(x,y,"bollard",[
    [225.896,486.526,0],[245.581,461.623,0]
  ])
  props(x,y,"bus_stop",[
    [227.788,-354.115,104.2],[239.858,-354.126,104.2],[482.665,160.805,116.57],[484.397,-174.801,26.56],[444.404,206.535,116.57]
  ])
}
