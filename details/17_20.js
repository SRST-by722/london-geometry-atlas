// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=13500, y=16500
  fixtures(x,y,"retaining_wall",[
    [-424.78,-500.0,-423.21,-479.85],[-423.21,-479.85,-422.47,-437.23],[-422.47,-437.23,-423.21,-402.03],[-423.21,-402.03,-428.41,-342.39],[-428.41,-342.39,-435.47,-256.62],[-435.47,-256.62,-437.7,-207.52],
    [-437.7,-207.52,-431.39,-152.88],[-431.39,-152.88,-429.72,-143.62],[-429.72,-143.62,-417.63,-96.18],[-417.63,-96.18,-390.32,9.77],[-390.32,9.77,-359.1,134.06],[-359.1,134.06,-330.29,249.65],
    [-330.29,249.65,-294.05,392.83],[-294.05,392.83,-266.89,500.0]
  ])
}
