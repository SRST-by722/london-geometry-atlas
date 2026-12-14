// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=17500, y=-20500
  fixtures(x,y,"fence",[
    [-200.79,-500.0,-171.79,-425.54],[-171.79,-425.54,-152.54,-404.81]
  ])
  fixtures(x,y,"hedge",[
    [360.08,140.6,385.82,292.42],[500.0,315.36,453.75,306.3],[453.75,306.3,385.82,292.42],[385.82,292.42,327.37,280.92],[500.0,112.58,473.78,105.7],[473.78,105.7,394.61,84.07],
    [-305.8,-500.0,-281.39,-391.27],[101.96,78.35,121.07,0.66]
  ])
  fixtures(x,y,"wall",[
    [-126.9,-186.27,-126.81,-180.49]
  ])
  props(x,y,"bus_stop",[
    [388.027,60.962,284.23],[181.749,367.714,273.63],[418.507,-20.39,284.74]
  ])
  props(x,y,"post_box",[
    [236.126,112.158,0]
  ])
  props(x,y,"street_lamp",[
    [475.337,-162.244,0],[191.539,351.807,0],[225.699,125.828,0],[339.103,122.611,0]
  ])
}
