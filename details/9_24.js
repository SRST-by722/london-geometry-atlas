// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=5500, y=20500
  fixtures(x,y,"fence",[
    [-265.38,-225.75,-264.46,-213.04]
  ])
  fixtures(x,y,"hedge",[
    [-419.05,-261.62,-388.43,-310.2],[-388.43,-310.2,-276.6,-500.0],[-500.0,-373.09,-468.72,-369.43],[-468.72,-369.43,-388.43,-310.2],[-152.04,-339.81,-228.58,-500.0],[-42.97,-500.0,-70.26,-452.36],
    [179.25,-500.0,94.77,-362.03],[-460.09,-196.34,-458.95,-198.15],[205.63,-301.38,94.77,-362.03],[94.77,-362.03,-70.26,-452.36],[-70.26,-452.36,-162.73,-500.0]
  ])
}
