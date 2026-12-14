// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=-4500, y=11500
  props(x,y,"bicycle_stand",[
    [-454.844,-378.882,181.94],[-392.394,-334.188,85.83],[-479.559,-413.926,217.01]
  ])
  fixtures(x,y,"hedge",[
    [-440.56,361.63,-412.5,340.4]
  ])
  props(x,y,"bus_stop",[
    [46.54,-358.366,289.84],[395.011,49.03,13.33],[-136.707,-79.088,14.07],[-86.487,-78.431,15.86],[41.537,-31.131,12.34],[-19.907,52.982,77.27],
    [41.392,-43.978,12.34],[20.862,421.527,77.99],[425.768,68.266,9.55],[105.192,495.399,218.79],[72.378,-389.524,289.84],[-2.336,-141.404,98.47],
    [6.775,-209.276,270.66],[10.448,-90.053,295.04],[3.609,209.029,90.48]
  ])
  props(x,y,"post_box",[
    [89.249,289.625,0],[10.822,-38.022,0],[453.345,493.217,0],[-224.065,-114.599,0],[75.939,-398.886,0]
  ])
  trees(x,y,[
    [440.714,126.386,8.5,2.34]
  ])
}
