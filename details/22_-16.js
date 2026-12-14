// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=18500, y=-19500
  props(x,y,"bench",[
    [-256.649,-155.449,330.75]
  ])
  fixtures(x,y,"hedge",[
    [0.52,-349.1,-0.59,-389.59],[-0.59,-389.59,1.64,-440.72],[1.64,-440.72,-0.11,-500.0],[12.42,-233.62,18.74,-188.1],[18.74,-188.1,31.38,-145.55],[31.38,-145.55,33.6,-103.02],
    [33.6,-103.02,37.69,-63.47],[37.69,-63.47,46.61,-22.05],[46.61,-22.05,53.3,15.26],[53.3,15.26,62.58,44.48]
  ])
  fixtures(x,y,"wall",[
    [500.0,111.37,498.91,111.94],[498.91,111.94,500.0,114.03]
  ])
  props(x,y,"bus_stop",[
    [451.04,-441.362,265.39]
  ])
  trees(x,y,[
    [-31.49,-163.074,8.5,2.34],[-29.224,-136.435,8.5,2.34],[-93.295,-212.778,8.5,2.34]
  ])
}
