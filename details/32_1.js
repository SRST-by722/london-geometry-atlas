// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=28500, y=-2500
  fixtures(x,y,"fence",[
    [42.14,-206.25,48.28,-185.04],[48.28,-185.04,75.0,-192.79],[75.0,-192.79,68.86,-213.99],[68.86,-213.99,46.39,-207.49],[46.39,-207.49,42.14,-206.25]
  ])
}
