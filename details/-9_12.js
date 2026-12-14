// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=-12500, y=8500
  props(x,y,"bench",[
    [-97.648,70.966,42.63]
  ])
  props(x,y,"bicycle_stand",[
    [-70.376,299.973,263.49],[-58.452,426.365,95.11],[-54.849,351.937,143.01],[-374.725,-4.096,260.98],[113.903,423.838,197.51]
  ])
  props(x,y,"bus_stop",[
    [-38.822,-171.944,259.17],[-41.719,-219.778,257.44],[141.729,244.858,339.04],[126.631,238.636,338.32],[-82.758,-431.519,257.88],[-426.989,396.108,34.05],
    [-386.975,410.68,34.04],[444.886,133.316,341.7],[445.204,121.249,160.47],[-82.405,48.869,287.2],[-61.632,23.344,298.68],[-74.305,341.862,239.17],
    [-68.838,464.458,89.91],[-59.727,415.545,89.95],[-8.204,323.138,319.03]
  ])
  props(x,y,"traffic_signal",[
    [-92.826,-488.37,253.35]
  ])
  trees(x,y,[
    [482.329,139.405,8.5,2.34]
  ])
  props(x,y,"waste_basket",[
    [-41.788,-169.194,0],[-95.334,67.827,0]
  ])
}
