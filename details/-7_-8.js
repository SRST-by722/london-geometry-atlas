// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=-10500, y=-11500
  fixtures(x,y,"wall",[
    [478.54,353.52,475.89,351.22],[475.89,351.22,475.56,350.06],[475.56,350.06,475.88,348.63],[475.88,348.63,478.34,346.31]
  ])
  props(x,y,"bus_stop",[
    [438.045,482.677,321.14],[446.429,457.496,318.77]
  ])
}
