# London Geometry Atlas

The 3D view opens above Big Ben. Drag to pan, right-drag to orbit or use two fingers to rotate and zoom. You can move with the arrow keys or WASD. Double-click to move closer. Use the crosshair to return to your selection. Find a place or a kilometre square with the search box. The fragment identifies a destination, for example `#big-ben`, `#st-pauls`, `#b_12_4` or `#royal-albert-hall`.

Coverage retains the map. Each cell has a review status and an update date. Green intensity indicates ordinary building counts. The 64 blue cells are by Yueyan’s CANOPY team. The surrounding district and its 14 reviewed landmarks are by this project. Select a marker or cell to see it in context. Changes lists the revisions, affected items and source checksums.

Nearby cells load on demand. Distant cells use simplified building masses. When a reviewed landmark is present, only its matched source groups are hidden. The Palace of Westminster has conditional approval because the surveys differ at the river wing and west corridor. Buckingham Palace is assigned to b_7_3 and extends into b_8_3. All 1,735 cells include their mapped roads, paths, parks and water where present. Green spaces and woodland appear as flat colour areas. Mapped trees and street furniture appear in 3D with estimated sizes and orientations. There is no terrain relief, vehicle traffic or detailed road surfacing. The small offsets between surfaces do not measure real heights. See status.json for the realm and details file paths and checksums.

## Sources and limits

Some roads change category where the two districts meet. A few building outlines overlap roads, and some mapped trees appear on roads or in water.

With Yueyan’s permission, the 3D engine is adapted from `london/viewer.js` in her public [CANOPY geometry demo](https://github.com/CANOPY-WORLD/canopy-geometry-demo/tree/40069b8ba828c1700d32c124c165f4f3f434246a). Its commit is 40069b8ba828c1700d32c124c165f4f3f434246a. The same public repository supplied the existing district at commit 40069b8ba828c1700d32c124c165f4f3f434246a on 2026-12-14 UTC, including all 64 building cells and 267 standalone landmarks. This snapshot may differ from later versions. See [file credits and checksums](THIRD_PARTY.md).

Building and map sources include Overture Maps, Microsoft ML Buildings, and [© OpenStreetMap contributors](https://www.openstreetmap.org/copyright) under ODbL 1.0. Environment Agency LiDAR © Environment Agency copyright and/or database right 2017, 2018, 2020. Regional boundaries use ONS and Ordnance Survey data. Contains public sector information under the [Open Government Licence v3.0](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/).

Heights include estimates. Facades, roof forms, material patterns, tower details and missing features are partly inferred. These models are visual interpretations and are unsuitable for site measurement. Source credits describe the underlying datasets. They grant no additional licence to the assembled work.

## Local viewing

Serve the root directory over HTTP with a static server and open it in a WebGL 2 browser.
