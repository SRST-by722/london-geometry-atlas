// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=20500, y=11500
  props(x,y,"bus_stop",[
    [296.768,-474.094,20.18],[279.245,-492.796,20.18],[3.568,298.82,115.73],[-30.688,343.147,115.73],[498.425,-409.273,19.87],[397.492,-101.53,163.79],
    [278.566,-79.611,162.55],[-67.556,463.261,264.71],[-106.219,462.893,154.62],[83.43,127.833,115.41],[93.456,76.893,115.07],[475.677,295.035,342.26],
    [90.067,185.441,24.77],[168.779,208.439,24.77],[-394.583,-465.7,200.98]
  ])
  props(x,y,"post_box",[
    [342.117,-449.848,0],[406.341,-118.15,0],[58.34,182.725,0]
  ])
}
