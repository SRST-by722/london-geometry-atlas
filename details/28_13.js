// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=24500, y=9500
  props(x,y,"bicycle_stand",[
    [293.639,-51.714,301.87],[318.147,-78.475,309.5]
  ])
  fixtures(x,y,"fence",[
    [-500.0,-436.07,-471.9,-443.38],[-471.9,-443.38,-475.36,-500.0]
  ])
  fixtures(x,y,"hedge",[
    [73.34,-188.16,42.01,-212.7],[42.01,-212.7,-120.82,-189.2],[7.34,238.23,-148.01,242.84],[27.54,411.49,-113.22,410.51],[-102.23,500.0,-122.44,458.3],[-270.89,417.05,-170.02,447.31]
  ])
  props(x,y,"bus_stop",[
    [-393.499,473.87,33.19],[489.76,-168.855,342.93],[394.405,-141.537,326.71],[183.617,315.006,276.64],[200.405,277.781,279.63],[225.522,145.912,288.08],
    [251.935,105.892,287.92],[-422.967,468.549,31.47]
  ])
  props(x,y,"post_box",[
    [327.119,-81.948,0],[410.515,348.157,0]
  ])
}
