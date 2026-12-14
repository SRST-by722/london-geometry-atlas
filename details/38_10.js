// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=34500, y=6500
  fixtures(x,y,"hedge",[
    [457.21,-75.95,500.0,-261.8],[261.6,-242.28,84.52,-254.46],[84.52,-254.46,-44.48,-257.23],[-44.48,-257.23,-116.84,-258.77],[-32.11,-459.56,-44.48,-257.23],[84.52,-254.46,101.8,-485.45],
    [-67.22,-432.03,-71.32,-350.04],[-71.32,-350.04,-108.64,-351.76],[-153.73,-188.08,-380.41,-223.85],[-380.41,-223.85,-401.95,-227.25],[-401.95,-227.25,-390.17,-309.19]
  ])
  props(x,y,"bus_stop",[
    [306.732,-497.453,244.97]
  ])
}
