// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=-18500, y=-4500
  fixtures(x,y,"fence",[
    [-332.72,436.74,-311.81,436.64],[-311.81,436.64,-301.93,436.56],[-301.93,436.56,-300.98,436.39],[-300.98,436.39,-297.74,436.34],[-297.74,436.34,-294.81,436.45],[-294.81,436.45,-294.74,419.38],
    [-294.74,419.38,-297.62,419.37],[-297.62,419.37,-301.08,419.36],[-301.08,419.36,-319.14,419.28],[-319.14,419.28,-332.46,419.23],[-332.46,419.23,-332.72,436.74],[-414.3,-356.8,-448.49,-346.86],
    [-448.49,-346.86,-480.83,-347.42]
  ])
  fixtures(x,y,"wall",[
    [-326.46,463.58,-323.4,463.62],[-323.4,463.62,-323.35,459.99],[-323.35,459.99,-326.41,459.95],[-326.41,459.95,-326.46,463.58]
  ])
}
