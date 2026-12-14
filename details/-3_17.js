// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=-6500, y=13500
  fixtures(x,y,"fence",[
    [458.61,-300.11,474.04,-299.19],[474.04,-299.19,482.03,-296.77],[482.03,-296.77,492.63,-291.22],[492.63,-291.22,500.0,-299.24],[206.7,-361.77,231.17,-370.42],[203.26,-360.46,188.78,-353.61],
    [190.59,-368.81,199.59,-371.6],[202.58,-372.05,230.42,-380.26]
  ])
  props(x,y,"bus_stop",[
    [348.355,-490.503,214.34],[-173.913,-254.895,125.68],[-148.858,-265.916,125.68]
  ])
  props(x,y,"waste_basket",[
    [-301.992,-365.547,0]
  ])
}
