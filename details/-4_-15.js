// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=-7500, y=-18500
  fixtures(x,y,"fence",[
    [-212.0,-483.25,-205.86,-495.07],[-205.86,-495.07,-204.8,-500.0],[370.35,391.83,366.67,396.68],[363.84,392.7,367.39,388.2]
  ])
  fixtures(x,y,"hedge",[
    [16.78,-500.0,7.29,-478.0],[7.29,-478.0,-8.85,-459.01],[-8.85,-459.01,-13.53,-451.52],[-13.53,-451.52,-13.53,-444.43],[-13.53,-444.43,10.34,-351.77],[10.34,-351.77,16.85,-331.65]
  ])
  trees(x,y,[
    [-351.217,-375.144,7.13,1.96],[-448.941,-384.238,11.16,3.07]
  ])
}
