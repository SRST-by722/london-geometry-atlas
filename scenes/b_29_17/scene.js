export default function build({group,box,extrude}){
return group("realm_29_17",[
box("site",1000,1000,0.5,"#d4d2c7").at(25500,13500,-0.5),
group("grass",[
extrude("grass_0",[[25999.45,13020.86],[26000.0,13021.18],[26000.0,13000.0],[25961.95,13000.0],[25974.48,13006.59],[25986.96,13013.72]],0.035,[],"#a4bc8b")
]),
group("wood",[
extrude("wood_0",[[25961.95,13000.0],[25974.48,13006.59],[25983.56,13011.78],[25982.27,13000.0]],0.049,[],"#769679"),
extrude("wood_1",[[25999.45,13020.86],[26000.0,13021.18],[26000.0,13017.6],[25993.75,13017.6]],0.049,[],"#769679")
])
]).annotate({"title":"London · 29_17","attribution":"© OpenStreetMap contributors · ODbL · ONS and OS · OGL v3.0"})
}
