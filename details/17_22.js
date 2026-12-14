// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=13500, y=18500
  props(x,y,"bench",[
    [-432.314,-243.158,28.54],[-449.415,-234.642,28.54]
  ])
  props(x,y,"bollard",[
    [-421.845,-219.002,0]
  ])
  fixtures(x,y,"fence",[
    [-500.0,24.11,-492.26,9.04],[-492.26,9.04,-471.5,-3.7],[-469.95,-4.66,-467.85,-5.94],[-467.85,-5.94,-455.46,-13.55],[-455.46,-13.55,-425.82,-23.83]
  ])
  trees(x,y,[
    [-456.662,-240.798,8.5,2.34],[-466.418,-243.069,4.82,1.33]
  ])
  props(x,y,"waste_basket",[
    [-458.519,-233.162,0],[-457.265,-239.318,0],[-498.18,-77.693,0],[-487.835,-242.268,0],[-497.265,-134.733,0]
  ])
}
