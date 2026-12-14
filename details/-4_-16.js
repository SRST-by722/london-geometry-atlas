// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=-7500, y=-19500
  props(x,y,"bench",[
    [84.461,376.692,208.04]
  ])
  fixtures(x,y,"fence",[
    [-204.8,500.0,-182.31,395.76],[-182.31,395.76,-127.49,200.76],[-127.49,200.76,-117.6,170.78]
  ])
  fixtures(x,y,"hedge",[
    [-500.0,176.49,-460.82,218.48],[-460.82,218.48,-433.68,249.45],[-433.68,249.45,-409.52,273.71],[-409.52,273.71,-351.92,298.7],[91.6,390.07,60.12,398.54],[60.12,398.54,38.85,463.38],
    [38.85,463.38,22.85,485.93],[22.85,485.93,16.78,500.0],[-447.53,214.88,-485.59,-20.81],[-485.59,-20.81,-500.0,-107.61]
  ])
  trees(x,y,[
    [-315.727,200.918,8.5,2.34],[-99.991,408.451,8.5,2.34]
  ])
}
