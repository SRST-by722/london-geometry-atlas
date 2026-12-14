// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=29500, y=8500
  props(x,y,"bicycle_stand",[
    [-336.303,162.671,87.04],[-326.374,65.077,90.29]
  ])
  props(x,y,"bollard",[
    [203.813,213.934,0]
  ])
  fixtures(x,y,"fence",[
    [-259.0,398.78,-258.21,395.1],[-258.21,395.1,-257.13,392.99],[-257.13,392.99,-254.59,391.32],[-254.59,391.32,-251.56,390.45],[-251.56,390.45,-247.74,390.81],[-263.99,368.77,-259.65,372.95]
  ])
  props(x,y,"bus_stop",[
    [-437.256,-446.981,86.65],[-341.014,-41.311,92.35],[-335.201,-147.52,80.27],[-147.742,439.412,25.33],[-6.137,491.231,26.27],[-325.598,250.836,71.78],
    [-320.886,199.507,266.93]
  ])
  props(x,y,"post_box",[
    [-340.467,162.382,0],[104.447,168.126,0]
  ])
  props(x,y,"traffic_signal",[
    [-104.963,452.403,25.54],[-58.512,471.193,25.76],[-91.307,480.466,322.4],[-69.093,443.675,141.19],[-68.483,451.69,140.11],[-92.429,471.538,320.24]
  ])
}
