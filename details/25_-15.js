// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=21500, y=-18500
  props(x,y,"bench",[
    [117.397,-94.886,0],[127.319,-107.443,0],[132.807,-121.58,349.49],[130.853,-61.334,293.23],[124.153,-102.166,0]
  ])
  props(x,y,"bollard",[
    [148.91,499.416,0],[150.51,486.38,0]
  ])
  fixtures(x,y,"hedge",[
    [-101.77,-500.0,-206.57,-450.15],[-221.37,-500.0,-206.57,-450.15],[-206.57,-450.15,-136.03,-291.21]
  ])
  props(x,y,"bus_stop",[
    [200.273,492.069,350.54],[113.074,473.256,193.75],[77.757,434.828,268.7],[89.024,432.646,268.7],[126.356,-46.105,291.93],[-444.551,496.677,23.15],
    [294.359,-317.692,293.85],[62.923,260.457,269.74],[296.57,-296.051,296.0],[141.205,-48.343,293.23]
  ])
  props(x,y,"post_box",[
    [101.142,16.167,0]
  ])
  trees(x,y,[
    [489.364,-368.921,8.5,2.34],[203.044,-21.17,6.4,1.18],[411.498,471.152,8.5,2.34]
  ])
}
