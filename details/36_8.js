// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=32500, y=4500
  fixtures(x,y,"hedge",[
    [-271.95,-357.49,-156.33,-416.62],[-156.33,-416.62,-98.51,-386.97],[-98.51,-386.97,-5.89,-404.87],[-5.89,-404.87,11.25,-414.2],[11.25,-414.2,136.87,-482.58],[136.87,-482.58,142.03,-500.0],
    [11.25,-414.2,35.55,-287.27],[101.56,44.54,110.27,147.81],[110.27,147.81,97.98,402.92],[-92.89,157.02,-193.18,77.77],[9.2,447.66,160.85,399.01],[160.85,399.01,241.88,359.65],
    [241.88,359.65,334.62,329.44]
  ])
}
