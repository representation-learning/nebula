# Dataset preparation for NEBULA

Obtain the source data directly through each provider. Keep licensed RGB panoramas, depth maps and derived point arrays in local storage.

| Source | Training | Validation | Test |
|---|---:|---:|---:|
| [Stanford 2D-3D-S](https://cvgl.stanford.edu/resources.html) | 832 | 208 | 373 |
| [Matterport3D](https://niessner.github.io/Matterport/) via [360MonoDepth](https://manurare.github.io/360monodepth/) | 6,946 | 888 | 1,850 |
| [Structured3D](https://structured3d-dataset.org/) | 163,534 | 15,984 | 15,273 |

* For Stanford use areas 1–4 for training, area 6 for validation, and both sections of area 5 for testing.
* For Matterport use the aligned equirectangular RGB and rendered depth pairs from 360MonoDepth, with the paper's scene split. Check the counts against the exact release used for training.
* For Structured3D use scenes 00000–02999, 03000–03249, and 03250–03499 respectively. Include available empty, simple, and full furnishings under rawlight, coldlight, and warmlight. Depth can be shared across lighting variants within a single furnishing configuration.

Decode depth to meters. Exclude invalid source depths and masked polar regions from supervision and evaluation. Keep finite targets above 0.1 m and at most 10 m. For RGB visualization, sample the panorama at every canonical point independently of depth validity.

The observation counts describe the experiments. A reproducible release also needs the exact source versions, authorized split manifests, preprocessing commands, and checksums from the training pipeline.
