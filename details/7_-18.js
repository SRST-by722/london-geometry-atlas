// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=3500, y=-21500
  props(x,y,"bench",[
    [-376.625,-256.849,75.01],[-369.772,-222.529,75.01]
  ])
  props(x,y,"bollard",[
    [382.504,-311.696,0]
  ])
  fixtures(x,y,"fence",[
    [-5.07,68.69,0.32,69.18],[0.32,69.18,15.41,86.55],[15.41,86.55,17.37,85.07]
  ])
  fixtures(x,y,"hedge",[
    [-500.0,15.0,-492.79,33.56],[-492.79,33.56,-482.73,62.25]
  ])
  props(x,y,"bus_stop",[
    [381.042,-263.361,67.63],[359.064,-364.796,68.47],[-307.246,47.287,336.76],[-344.274,256.612,197.08],[-202.406,244.011,75.46],[456.137,271.985,341.36],
    [424.486,215.958,18.44],[299.843,79.325,47.07],[294.293,94.72,69.52],[166.062,-14.718,270.81]
  ])
  props(x,y,"post_box",[
    [-184.475,267.466,0],[460.412,-451.024,0],[-482.996,121.793,0],[-107.973,90.457,0],[299.739,103.169,0]
  ])
  props(x,y,"traffic_signal",[
    [381.028,-287.573,67.15],[385.089,-278.445,66.86]
  ])
  trees(x,y,[
    [-63.206,-280.571,8.5,2.34],[-53.354,-376.885,8.5,2.34],[-53.728,-357.649,8.5,2.34]
  ])
  props(x,y,"waste_basket",[
    [-386.484,-306.887,0]
  ])
}
