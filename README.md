# London Geometry Atlas

release-001 is a static, interactive preview of London building geometry. Open the map, choose a one-kilometre cell or search for a landmark. Drag to orbit, scroll or pinch to zoom, and use Reset view to return to the starting angle. Changes shows the revision, date, affected items and source hashes. Only the selected model loads.

The blue existing district covers 64 cells by Yueyan’s CANOPY team. This project produced the surrounding London coverage, including the eastern pilot, and its separately reviewed landmarks. On the map, green intensity reflects the number of ordinary building groups. Markers open individual models. A cell may include a simpler representation of a landmark or have a gap at its location. Landmarks are not superimposed on the cell. The complete Buckingham Palace model is assigned to b_7_3 and extends into b_8_3.

## Sources and limits

With Yueyan’s permission, the viewer comes from the public [CANOPY geometry demo](https://github.com/CANOPY-WORLD/canopy-geometry-demo/tree/40069b8ba828c1700d32c124c165f4f3f434246a). Its commit is 40069b8ba828c1700d32c124c165f4f3f434246a. The same public repository supplied the existing district at commit 40069b8ba828c1700d32c124c165f4f3f434246a on 2026-12-14 UTC, including all 64 building cells and 267 standalone landmarks. This snapshot may differ from later versions. See [file credits and checksums](THIRD_PARTY.md).

Building and map sources include Overture Maps, Microsoft ML Buildings, and [© OpenStreetMap contributors](https://www.openstreetmap.org/copyright) under ODbL 1.0. Environment Agency LiDAR © Environment Agency copyright and/or database right 2017, 2018, 2020. Regional boundaries use ONS and Ordnance Survey data. Contains public sector information under the [Open Government Licence v3.0](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/).

Heights include estimates. Facades, roof forms, material patterns, tower details and missing features are partly inferred. Water on the map is simplified. These models are visual interpretations and are unsuitable for site measurement. Source credits describe the underlying datasets. They grant no additional licence to the assembled work.

## Local viewing

Serve the root directory over HTTP with a static server and open it in a WebGL 2 browser.
