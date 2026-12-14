// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=19500, y=-23500
  fixtures(x,y,"hedge",[
    [-88.25,-408.48,-84.68,-408.61],[-79.99,-408.78,-73.11,-409.04],[-29.12,-398.37,-47.33,-319.02],[-47.33,-319.02,-50.49,-304.64],[-160.61,70.35,-167.35,97.08],[-167.35,97.08,-170.9,104.86],
    [-170.9,104.86,-173.91,117.78],[-159.97,66.32,-150.49,24.95],[-145.2,30.9,-151.13,54.06],[-151.13,54.06,-155.23,71.09],[-155.23,71.09,-162.98,105.69],[-162.98,105.69,-166.25,118.32]
  ])
  props(x,y,"post_box",[
    [244.398,214.334,0]
  ])
  trees(x,y,[
    [380.14,470.725,8.5,2.34]
  ])
}
