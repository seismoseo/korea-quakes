# Korean earthquakes, located independently

Live map: https://seismoseo.github.io/korea-quakes/

Every earthquake in the Korea Meteorological Administration's list (NECIS) since 2010, re-picked and re-located from
the raw waveforms with [PocketQuake](https://github.com/seismoseo/PocketQuake): PhaseNet+ picks, HYPOINVERSE in the 1-D
kim1983 crustal model (Kim & Kim, 1983), stations within 100 km. Each event comes with its stations, picks, residuals
and a 95 % uncertainty (ellipse and depth interval from HYPOINVERSE's covariance), next to KMA's location, and, where the
records allow, ML (Sheen et al., 2018) and spectral Mw computed with the code of the
[Korean Mw-ML study](https://github.com/seismoseo/korean_mw_ml), shown at its quality grades A and B.

Two location runs with the same programs: a batch for 2010 to mid-December 2026 (the lab's continuous archive, KS and
KG stations, pick weights by distance) and the live service from 2026-12-16 (NECIS event files, KS stations, pick
weights by probability), which reads KMA's list every hour.

Download: the page's *Download these events (CSV)* button saves the selected events with named columns and each
event's nearest-neighbour class, parent and cluster; the yearly CSV files are linked in the page's notes.

Data: `data/catalog/index.json` (years, sources), `data/catalog/YYYY.json` (one compact row per event; field names in
the file), `data/csv/YYYY.csv` (the same rows as CSV), `data/events/YYYY/<id>.json` (each event's fit, uncertainties,
magnitudes and every phase with its residual and weight). Times in UTC; KMA's region names as KMA gives them.

The map's filters (period, magnitude type and range, depth range, and the largest 95 % ellipse shown) are kept in the
address, so a filtered view can be shared as a link, e.g. `#period=all&mmin=4` or `#period=all&eh=5`.

Statistics: below the map, four plots follow the filters: the frequency–magnitude distributions of our ML and Mw (Mc by
maximum curvature + 0.2, Aki–Utsu b), our depths beside KMA's, Mw against ML (a quadratic fitted by the Korean Mw–ML
study's 50-bin median method, and that study's curve), and a 2-D histogram of Zaliapin & Ben-Zion nearest-neighbour
distances. The nearest neighbours are computed in the browser as soon as the catalog loads, over all located events,
with the settings of `kma_absolute_location/nnd.py` (KMA ML, fractal dimension 1.6, 500 km search, 0.05 km floor, η₀
where a two-Gaussian mixture on log₁₀ η crosses, triggering links up to 10 km); they were checked against that module
(same neighbour for every event). An event's popup on the map says whether it is background or triggered; its details
below the map show its cluster (the events joined to it by triggered links) on an enlarged map and in time. The map's
All | Background | Triggered switch (`#nnd=bg`, `#nnd=trig`) shows only background events, or only triggered events
together with the background events that started their clusters (ringed). An open page checks every 10 minutes for newly
published data and then recomputes everything, the nearest-neighbour classes, b and η₀ included.

Geology: the map's *Geology* switch shows KIGAM's 1:250,000 digital geological map of Korea
([doi:10.22747/data.20231227.5375](https://doi.org/10.22747/data.20231227.5375)), simplified to about 100 m and grouped
by age and rock type, with its mapped faults (`geology/`). Those files are derived from KIGAM's data and licensed
CC BY-NC 4.0, as stated in [geology/LICENSE.md](geology/LICENSE.md).

Limits: automatic picks without analyst review; one 1-D velocity model; the uncertainties are those of the picks in
that model, not of the model itself.
