// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=2500, y=-17500
  fixtures(x,y,"hedge",[
    [319.34,-500.0,322.73,-467.28],[322.73,-467.28,326.11,-446.36],[326.11,-446.36,324.42,-427.14]
  ])
  props(x,y,"bus_stop",[
    [177.311,268.411,273.4],[-141.969,381.344,93.4],[-137.146,176.962,21.57],[80.627,138.445,356.39],[-340.875,496.349,12.8],[161.687,374.253,272.91],
    [-25.53,91.992,182.55],[-280.379,457.353,96.39],[-260.569,404.232,186.31]
  ])
  props(x,y,"post_box",[
    [175.468,149.911,0],[428.779,354.171,0],[-270.776,415.998,0],[-161.182,-74.999,0]
  ])
}
