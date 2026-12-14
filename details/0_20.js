// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=-3500, y=16500
  props(x,y,"street_lamp",[
    [59.86,145.459,0],[16.804,-495.129,0],[24.024,-445.559,0],[30.973,-395.999,0],[38.332,-344.258,0],[45.683,-295.645,0],
    [52.501,-246.887,0],[58.218,-206.289,0],[65.437,-158.488,0],[71.438,-116.253,0],[77.84,-69.811,0],[84.783,-22.834,0],
    [91.732,25.378,0],[98.135,71.409,0],[104.537,117.852,0]
  ])
  props(x,y,"waste_basket",[
    [52.106,-401.688,0],[54.074,-389.365,0]
  ])
}
