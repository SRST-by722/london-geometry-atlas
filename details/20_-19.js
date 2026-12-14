// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=16500, y=-22500
  props(x,y,"bus_stop",[
    [431.371,337.314,167.18],[365.263,339.685,168.38],[-390.249,408.692,334.67],[-428.53,412.053,334.5],[144.615,436.8,152.63],[95.24,447.843,151.9]
  ])
  props(x,y,"post_box",[
    [304.394,354.178,0]
  ])
}
