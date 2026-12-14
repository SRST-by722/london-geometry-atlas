// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=19500, y=-21500
  fixtures(x,y,"hedge",[
    [-238.37,-471.92,-220.34,-467.96],[-220.34,-467.96,-212.45,-469.38],[-212.45,-469.38,-162.87,-460.61]
  ])
  props(x,y,"bus_stop",[
    [-463.25,341.66,301.25],[-465.71,396.318,281.18],[-268.329,-130.134,298.06],[-396.546,220.712,287.63]
  ])
  props(x,y,"post_box",[
    [-485.249,466.282,0]
  ])
  trees(x,y,[
    [214.881,87.585,8.5,2.34],[270.63,178.666,8.5,2.34],[286.989,168.959,8.5,2.34],[305.198,164.473,8.5,2.34],[297.763,193.216,8.5,2.34],[252.788,211.505,8.5,2.34],
    [265.427,220.467,8.5,2.34],[279.554,213.743,8.5,2.34],[276.582,232.411,8.5,2.34]
  ])
}
