// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=30500, y=3500
  fixtures(x,y,"fence",[
    [-56.67,451.76,-46.82,458.4],[-46.82,458.4,-42.62,456.95],[-42.62,456.95,-37.34,444.9],[-37.34,444.9,-56.67,451.76]
  ])
}
