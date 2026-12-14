// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=17500, y=-10500
  fixtures(x,y,"hedge",[
    [189.99,-277.74,210.52,-269.25],[210.52,-269.25,222.56,-261.36],[222.56,-261.36,229.7,-257.48],[229.7,-257.48,240.1,-246.15],[233.71,-244.81,224.94,-253.45],[221.96,-255.39,209.92,-263.29],
    [209.92,-263.29,187.47,-273.27]
  ])
  props(x,y,"bus_stop",[
    [-425.105,495.472,250.03]
  ])
  props(x,y,"post_box",[
    [318.538,394.161,0],[-287.748,81.42,0],[272.177,-497.019,0],[306.322,-186.181,0]
  ])
  trees(x,y,[
    [496.685,138.226,8.5,2.34]
  ])
}
