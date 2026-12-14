// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=-9500, y=-12500
  fixtures(x,y,"fence",[
    [461.64,208.76,290.22,426.35],[290.22,426.35,233.49,500.0]
  ])
  fixtures(x,y,"wall",[
    [500.0,69.42,478.84,99.31],[478.84,99.31,461.3,116.53],[461.3,116.53,442.39,173.23],[442.39,173.23,436.5,195.4],[436.5,195.4,269.81,407.66],[269.81,407.66,198.19,500.0]
  ])
}
