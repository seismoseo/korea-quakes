# Korean earthquakes, located independently

Live map: https://seismoseo.github.io/korea-quakes/

Every earthquake in the Korea Meteorological Administration's list (NECIS), re-picked and re-located from the raw
waveforms with [PocketQuake](https://github.com/seismoseo/PocketQuake): PhaseNet+ picks, HYPOINVERSE in the 1-D
kim1983 crustal model, KMA's KS stations within 100 km. Each event comes with its stations, picks, residuals and a
95 % uncertainty (ellipse and depth interval from HYPOINVERSE's covariance), next to KMA's location. The list is
checked every hour; an event appears once NECIS has published its waveform files.

Data: [`data/events.json`](data/events.json) (everything, including each phase's residual) and
[`data/events.csv`](data/events.csv) (one row per event). Times in UTC; KMA's region names as KMA gives them.

Limits: automatic picks without analyst review; KS stations only; one 1-D velocity model; the uncertainties are
those of the picks in that model, not of the model itself; magnitudes are KMA's.
