// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=-11500, y=12500
  props(x,y,"bollard",[
    [297.942,-264.853,0]
  ])
  fixtures(x,y,"hedge",[
    [410.68,442.3,385.58,455.47],[445.37,423.18,457.5,408.65],[457.5,408.65,478.05,392.83],[478.05,392.83,488.57,384.13]
  ])
  props(x,y,"post_box",[
    [289.676,-347.752,0],[-120.476,-401.085,0]
  ])
}
