// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=-4500, y=14500
  props(x,y,"street_lamp",[
    [31.636,-311.14,0],[-243.986,-23.279,0],[106.059,-358.606,0],[46.318,-395.008,0],[-56.54,-124.179,0],[-156.89,-18.269,0],
    [-126.778,-266.423,0],[32.488,-231.168,0],[-95.411,-54.17,0],[-276.96,52.24,0],[-122.447,-186.707,0],[-43.341,-202.381,0],
    [-142.499,-99.054,0],[94.529,-433.792,0],[-45.128,-277.51,0],[166.028,-484.063,0],[-46.008,-431.176,0],[95.582,-278.935,0]
  ])
  trees(x,y,[
    [495.161,294.026,8.5,2.34]
  ])
}
