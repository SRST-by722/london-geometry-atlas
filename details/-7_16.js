// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=-10500, y=12500
  fixtures(x,y,"fence",[
    [-176.58,448.63,-167.56,444.04],[-347.19,467.79,-311.32,491.31],[-311.32,491.31,-284.74,451.9],[-284.74,451.9,-316.25,430.82],[-316.25,430.82,-319.23,431.48],[-319.23,431.48,-322.48,432.19],
    [-322.48,432.19,-347.19,467.79]
  ])
  fixtures(x,y,"wall",[
    [-38.88,500.0,-38.46,498.23],[-38.46,498.23,-80.92,487.89],[-80.92,487.89,-83.81,500.0]
  ])
  props(x,y,"post_box",[
    [99.413,218.641,0]
  ])
}
