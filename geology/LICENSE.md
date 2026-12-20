# Geological map layer: source and licence

The files in this folder (`litho.json`, `faults.json`, `legend.json`) are derived from:

김정찬, 고희재, 이승렬, 이창범, 최성자, 박기화, 김동학, 황재하, 송교영, 이병주, 김유봉, 조등룡, 최현일, 전희영, 김복철, 기원서,
강필종, 진명식, 박덕원, 최범영, 최영섭 (2002). 수치지질도_25만축척_전국 [1:250,000 digital geological map of Korea], version 1.9
(2023-12-27). Korea Institute of Geoscience and Mineral Resources (KIGAM). https://doi.org/10.22747/data.20231227.5375

Copyright KIGAM. Licensed under the Creative Commons Attribution-NonCommercial 4.0 International licence
(CC BY-NC 4.0, https://creativecommons.org/licenses/by-nc/4.0/). The same licence applies to these derived files;
they may not be used for commercial purposes.

Changes made for this page:

- The lithology polygons were simplified as one coverage (shared boundaries kept shared) with a tolerance of
  0.001° (about 100 m), and all coordinates rounded to 0.0001° (about 10 m). The faults were simplified the same way.
- Each polygon was assigned to a display class (age group × rock type) from the map's own attributes (`ageno`,
  `lithoname`, `refrock`), with colours chosen for this page. They are not KIGAM's printed colours.
- The original Korean attributes (`lithoidx`, `lithoname`, `refrock`, `age`) are kept, one record per unit, in
  `legend.json` (`units`); `litho.json` refers to them by index (`k`). English age names were added.
- Fault types were translated: 단층 = fault, 추정단층 = inferred fault, 드러스트 = thrust.

The rest of this site (earthquake locations and magnitudes) is not covered by this notice.
