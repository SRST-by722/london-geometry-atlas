// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=11500, y=-13500
  props(x,y,"bench",[
    [395.059,-463.95,286.87],[329.671,-424.209,114.82],[338.963,-436.087,114.82],[260.965,-266.87,180.54]
  ])
  props(x,y,"bicycle_stand",[
    [371.992,-441.453,90.54],[-406.69,108.354,298.74],[-409.17,92.981,263.71]
  ])
  props(x,y,"bollard",[
    [-296.369,-343.024,0]
  ])
  fixtures(x,y,"fence",[
    [73.46,-218.49,56.86,-231.72],[56.86,-231.72,19.25,-228.88],[19.25,-228.88,6.28,-212.94],[6.28,-212.94,1.59,-207.16]
  ])
  fixtures(x,y,"wall",[
    [477.2,-466.15,478.67,-462.86],[478.67,-462.86,482.09,-459.71],[482.09,-459.71,485.96,-458.41],[473.72,-475.84,473.6,-479.74],[473.6,-479.74,474.73,-483.65],[474.73,-483.65,477.14,-487.03]
  ])
  props(x,y,"bus_stop",[
    [496.503,-429.608,252.55]
  ])
  props(x,y,"post_box",[
    [-499.827,-498.949,0],[486.249,-460.845,0],[-425.924,86.569,0]
  ])
  props(x,y,"waste_basket",[
    [473.624,-470.151,0],[472.516,-479.424,0],[395.544,-465.754,0]
  ])
}
