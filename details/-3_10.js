// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=-6500, y=6500
  props(x,y,"bicycle_stand",[
    [167.048,-261.099,328.41],[143.04,-284.409,212.41],[132.854,-293.126,212.41]
  ])
  props(x,y,"bollard",[
    [-106.052,-316.815,0],[-174.799,-46.431,0],[-201.157,-44.917,0]
  ])
  props(x,y,"bus_stop",[
    [-476.266,-215.714,168.67],[397.251,-419.284,207.38],[396.08,17.745,217.99],[363.466,-23.554,220.84],[-441.829,-234.794,166.54],[145.991,-153.754,91.78],
    [159.073,-175.706,90.38],[233.821,-256.067,180.48],[-29.211,182.921,93.55],[-195.371,-293.727,156.8],[-163.727,-318.44,156.99],[42.516,51.987,138.35],
    [34.312,77.323,138.5],[157.729,-364.003,94.43],[99.596,-315.423,184.16],[171.773,-394.549,93.16]
  ])
  props(x,y,"post_box",[
    [372.363,395.764,0],[415.661,33.452,0],[-438.171,-235.696,0]
  ])
}
