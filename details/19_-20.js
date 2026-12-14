// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=15500, y=-23500
  fixtures(x,y,"hedge",[
    [-201.53,450.61,-167.16,500.0],[-500.0,476.19,-466.77,460.64],[-500.0,50.75,-492.91,49.66],[-492.91,49.66,-412.03,285.12],[-324.63,500.0,-265.48,467.93],[-265.48,467.93,-213.61,453.94],
    [-213.61,453.94,-210.34,453.04],[-210.34,453.04,-201.53,450.61],[-201.53,450.61,-145.07,416.48],[-239.46,34.24,-171.3,34.06],[-485.02,43.28,-454.3,36.76],[-454.3,36.76,-324.9,52.56],
    [-324.9,52.56,-265.94,34.0],[-265.94,34.0,-248.7,35.5],[-500.0,-163.61,-431.12,-183.33],[-431.12,-183.33,-295.22,-197.89],[-295.22,-197.89,-247.76,-208.44]
  ])
}
