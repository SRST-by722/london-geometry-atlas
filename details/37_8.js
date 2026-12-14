// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=33500, y=4500
  fixtures(x,y,"hedge",[
    [227.84,-460.59,229.07,-500.0]
  ])
  props(x,y,"bus_stop",[
    [-160.037,-485.062,10.67],[-98.447,-484.762,10.66],[347.305,-403.354,13.61],[362.237,-410.89,13.61],[85.617,-440.746,10.73],[24.055,-462.921,11.78]
  ])
  props(x,y,"post_box",[
    [398.315,-393.669,0]
  ])
  props(x,y,"street_lamp",[
    [-26.29,-470.613,100.0],[-61.184,-477.993,100.0]
  ])
}
