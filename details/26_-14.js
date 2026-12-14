// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=22500, y=-17500
  props(x,y,"bicycle_stand",[
    [447.953,-392.081,342.83]
  ])
  fixtures(x,y,"hedge",[
    [-500.0,258.15,-482.15,237.45],[-482.15,237.45,-466.54,223.28],[-466.54,223.28,-436.07,208.37],[-436.07,208.37,-415.99,202.4],[-415.99,202.4,-369.38,241.0],[-369.38,241.0,-183.54,482.67],
    [-183.54,482.67,-179.28,500.0],[-178.86,464.21,-68.83,417.97]
  ])
}
