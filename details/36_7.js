// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=32500, y=3500
  fixtures(x,y,"hedge",[
    [297.55,144.15,370.52,157.01],[142.03,500.0,158.37,444.81],[-351.77,-94.96,-474.04,-131.94]
  ])
  props(x,y,"bus_stop",[
    [-105.988,348.137,186.91],[-122.735,334.934,186.91]
  ])
}
