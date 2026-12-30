# NEBULA
### A Spherical Representation for Panoramic Depth Estimation

[Jerome Quenum](https://jquenum.github.io/) · [David Eigen](https://deigen.net) · [Michael Gormish](https://www.linkedin.com/in/michaelgormish)  
Nebius, Inc.

![NEBULA samples a panorama on a sphere and predicts metric depth](assets/teaser.png)

How far away is each point in a 360° image? NEBULA samples a single panorama at **131,072 directions** on a Fibonacci sphere. Its encoder and decoder process spherical neighborhoods directly. The model estimates depth in meters and supports two forms of predictive uncertainty.

[Project website](https://representation-learning.github.io/nebula/) · [Hugging Face](https://huggingface.co/jquenum/nebula) · [Dataset notes](DATA.md) · [Citation](#citation)

## Results

Each model learns from scratch on its target dataset. The table reports absolute relative error for the Fibonacci-supervised models. Lower values indicate more accurate predictions.

| Dataset | Fibonacci | ERP | Area-weighted ERP |
| --- | ---: | ---: | ---: |
| Structured3D | 0.0363 | 0.0356 | 0.0386 |
| Stanford 2D-3D-S | 0.1404 | 0.1364 | 0.1403 |
| Matterport3D | 0.1387 | 0.1269 | 0.1398 |

ERP denotes the equirectangular panorama. Area weighting accounts for the smaller solid angles represented by pixels near the poles.

On Stanford, selecting the half of points with the lowest epistemic uncertainty reduces AbsRel from 0.1404 to 0.1116. This is an error estimate for a subset of the scene.

## Method

![Spherical encoder and decoder with depth and uncertainty outputs](assets/nebula.png)

Local slot convolutions gather features in a fixed order around each point. At the coarsest level, a transformer exchanges information across 32 spherical regions. The decoder maps the features back to the original sampling directions.

## Availability

This repository presents figures and results from the paper. Model code, checkpoints and processed datasets are not publicly available.

## Citation

Quenum, Jerome, David Eigen, and Michael Gormish. *NEBULA: A Spherical Representation for Panoramic Depth Estimation*. Manuscript.
