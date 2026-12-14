// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=19500, y=-18500
  props(x,y,"bench",[
    [-387.283,333.271,56.73],[-412.164,291.76,281.21]
  ])
  fixtures(x,y,"hedge",[
    [-103.31,192.49,-63.18,173.63],[-63.18,173.63,-27.75,153.06]
  ])
  props(x,y,"bus_stop",[
    [-45.297,-103.791,267.62],[-207.299,-403.575,247.03],[-193.601,-402.25,247.03],[146.126,408.011,264.41]
  ])
}
