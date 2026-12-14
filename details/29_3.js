// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=25500, y=-500
  props(x,y,"bollard",[
    [227.86,-379.847,0],[264.014,-475.671,0],[246.29,-374.058,0],[280.235,-468.658,0]
  ])
  fixtures(x,y,"fence",[
    [-500.0,88.62,-481.27,84.33],[-500.0,-2.01,-494.66,0.62],[-494.66,0.62,-452.43,37.96],[-452.43,37.96,-444.22,54.94],[-444.22,54.94,-439.98,67.33],[-439.98,67.33,-432.26,76.53],
    [-432.26,76.53,-426.71,81.13],[-426.71,81.13,-417.26,83.12],[-417.26,83.12,-279.23,52.25]
  ])
}
