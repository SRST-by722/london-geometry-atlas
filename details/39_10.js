// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=35500, y=6500
  fixtures(x,y,"hedge",[
    [-500.0,-261.8,-450.86,-475.23],[-359.71,-75.51,-344.76,-148.63],[-91.31,-478.95,55.88,-483.75],[55.88,-483.75,171.17,-469.21],[27.84,-281.86,55.88,-483.75]
  ])
  props(x,y,"bus_stop",[
    [-356.7,-452.424,15.57],[-358.266,-470.391,15.57],[-116.09,-109.315,5.93],[-136.925,-119.701,5.93]
  ])
  props(x,y,"post_box",[
    [-322.479,-442.572,0]
  ])
}
