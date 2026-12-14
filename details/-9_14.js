// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=-12500, y=10500
  props(x,y,"bench",[
    [-491.018,131.512,211.07]
  ])
  props(x,y,"bollard",[
    [-154.007,38.661,0]
  ])
  fixtures(x,y,"fence",[
    [288.04,8.2,275.39,40.24],[275.39,40.24,315.88,56.17],[315.88,56.17,328.54,24.13],[328.54,24.13,288.04,8.2],[286.04,4.11,329.96,21.73],[329.96,21.73,342.94,-10.49],
    [342.94,-10.49,299.02,-28.11],[299.02,-28.11,286.04,4.11]
  ])
  props(x,y,"bus_stop",[
    [-424.384,-481.78,331.45],[-137.905,390.163,219.15],[-182.817,312.896,238.83]
  ])
  props(x,y,"post_box",[
    [281.954,-211.741,0],[-210.041,306.963,0],[-475.297,165.888,0],[-46.146,454.762,0],[280.395,284.81,0],[70.189,-103.951,0],
    [15.943,171.91,0],[-329.715,-195.578,0]
  ])
}
