// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=22500, y=12500
  props(x,y,"bench",[
    [169.498,-402.365,52.15],[411.972,-9.074,12.07],[476.098,14.838,19.24],[420.473,294.294,216.95]
  ])
  fixtures(x,y,"fence",[
    [472.88,19.98,500.0,29.99],[-166.74,-305.29,-190.27,-339.0],[-146.34,-281.07,-164.11,-301.8],[464.04,16.72,421.87,1.15],[-225.5,-288.35,-224.08,-289.33],[192.43,-394.72,185.59,-390.05],
    [185.59,-390.05,192.3,-375.07],[192.3,-375.07,196.33,-361.96],[196.33,-361.96,233.88,-345.36]
  ])
  fixtures(x,y,"hedge",[
    [437.4,-363.13,500.0,-337.01]
  ])
  props(x,y,"bus_stop",[
    [-483.031,-298.671,216.26]
  ])
  trees(x,y,[
    [0.836,-487.792,8.5,2.34],[30.616,-472.007,4.94,1.36],[116.998,-467.187,5.22,1.44]
  ])
  props(x,y,"waste_basket",[
    [159.569,-413.342,0]
  ])
}
