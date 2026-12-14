// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=-5500, y=7500
  props(x,y,"bench",[
    [35.666,-90.152,268.27],[-21.926,-96.285,84.43],[403.025,289.247,98.41],[-0.357,-134.579,263.99],[399.201,392.018,183.33]
  ])
  props(x,y,"bollard",[
    [-442.146,465.834,0]
  ])
  fixtures(x,y,"fence",[
    [302.67,223.36,305.34,224.17],[305.34,224.17,302.07,234.02],[301.44,236.09,297.8,235.25],[297.8,235.25,299.88,229.62]
  ])
  fixtures(x,y,"hedge",[
    [-205.82,343.58,-19.53,344.97],[-19.53,344.97,-8.38,209.14],[-8.38,209.14,-29.25,156.92],[-29.25,156.92,-125.0,148.34],[-125.0,148.34,-205.43,138.05]
  ])
  props(x,y,"traffic_signal",[
    [301.206,221.888,109.64],[303.992,238.686,291.95]
  ])
  trees(x,y,[
    [-152.826,50.211,8.5,2.34]
  ])
  props(x,y,"waste_basket",[
    [35.458,-96.163,0],[-20.34,-91.877,0]
  ])
}
