// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=-500, y=17500
  fixtures(x,y,"fence",[
    [-224.51,-292.34,-232.18,-295.35],[-232.18,-295.35,-238.13,-280.26],[-238.13,-280.26,-224.47,-274.88],[-224.47,-274.88,-232.37,-254.7],[-232.37,-254.7,-259.78,-264.69],[-259.78,-264.69,-238.04,-319.8],
    [-238.04,-319.8,-210.9,-309.98],[-210.9,-309.98,-218.79,-290.06]
  ])
  props(x,y,"bus_stop",[
    [119.226,-415.787,294.69]
  ])
  trees(x,y,[
    [462.467,-343.462,7.92,2.18],[471.883,-351.321,8.5,2.34],[488.748,-346.512,7.9,2.17],[497.291,-333.633,9.94,2.73],[468.162,-300.671,8.5,2.34],[468.599,-280.155,8.5,2.34],
    [480.426,-495.825,8.5,2.34],[492.683,-25.512,8.05,2.21],[488.297,-41.586,13.94,3.83]
  ])
}
