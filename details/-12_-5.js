// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=-15500, y=-8500
  props(x,y,"bicycle_stand",[
    [417.779,310.815,132.61],[401.615,274.158,64.48]
  ])
  fixtures(x,y,"fence",[
    [500.0,406.45,488.82,405.47],[488.82,405.47,456.06,404.5],[489.13,350.43,489.15,346.35],[489.15,346.35,500.0,348.34],[489.15,346.35,474.41,343.33],[474.41,343.33,456.06,404.5],
    [378.45,238.6,380.48,242.63],[380.48,242.63,381.76,245.18],[381.76,245.18,383.0,247.64],[383.0,247.64,373.02,252.95],[373.02,252.95,370.61,248.3],[370.61,248.3,380.48,242.63]
  ])
  props(x,y,"bus_stop",[
    [417.766,359.796,287.88],[403.943,276.762,64.48]
  ])
  trees(x,y,[
    [485.952,453.549,5.17,1.42],[499.851,458.091,11.91,3.28]
  ])
}
