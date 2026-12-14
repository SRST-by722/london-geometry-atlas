// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=33500, y=6500
  fixtures(x,y,"hedge",[
    [-70.5,246.51,-51.89,108.75],[31.0,232.63,-6.27,234.63],[-6.27,234.63,-57.12,242.64]
  ])
  props(x,y,"bus_stop",[
    [-461.607,441.438,239.27]
  ])
}
