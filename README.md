<h3 align="center">NEBULA: A Spherical Representation for Panoramic Depth Estimation</h3>

<p align="center">
  <a href="https://jquenum.github.io/">Jerome Quenum</a> ·
  <a href="https://deigen.net">David Eigen</a> ·
  <a href="https://www.linkedin.com/in/michaelgormish">Michael Gormish</a><br>
  Nebius, Inc.
</p>

<p align="center">
  <a href="https://arxiv.org/abs/2612.47882">arXiv</a> ·
  <a href="https://representation-learning.github.io/nebula/">Project website</a> ·
  <a href="https://huggingface.co/representation-learning/nebula">Hugging Face</a> ·
  <a href="DATA.md">Dataset notes</a> ·
  <a href="#citation">Citation</a>
</p>

![NEBULA samples a panorama on a sphere and predicts metric depth](assets/teaser.png)

How far away is each point in a 360° image? NEBULA samples a single panorama at **131,072 directions** on a Fibonacci sphere. Its encoder and decoder process spherical neighborhoods directly. The model estimates depth in meters and supports two forms of predictive uncertainty.

## Results

Each model learns from scratch on its target dataset. The table reports absolute relative error for the Fibonacci-supervised models. Lower values indicate more accurate predictions.

<table align="center">
  <thead>
    <tr><th align="center">Dataset</th><th align="center">Fibonacci</th><th align="center">ERP</th><th align="center">Area-weighted ERP</th></tr>
  </thead>
  <tbody>
    <tr><td align="center">Structured3D</td><td align="center">0.0363</td><td align="center">0.0356</td><td align="center">0.0386</td></tr>
    <tr><td align="center">Stanford 2D-3D-S</td><td align="center">0.1404</td><td align="center">0.1364</td><td align="center">0.1403</td></tr>
    <tr><td align="center">Matterport3D</td><td align="center">0.1387</td><td align="center">0.1269</td><td align="center">0.1398</td></tr>
  </tbody>
</table>

ERP denotes the equirectangular panorama. Area weighting accounts for the smaller solid angles represented by pixels near the poles.

On Stanford, selecting the half of points with the lowest epistemic uncertainty reduces AbsRel from 0.1404 to 0.1116. This is an error estimate for a subset of the scene.

## Method

![Spherical encoder and decoder with depth and uncertainty outputs](assets/nebula.png)

Local slot convolutions gather features in a fixed order around each point. At the coarsest level, a transformer exchanges information across 32 spherical regions. The decoder maps the features back to the original sampling directions.

## Availability

Inference code, pretrained depth checkpoints, and data preparation instructions are coming soon.

## Citation

```bibtex
@misc{quenum2026nebulasphericalrepresentationpanoramic,
      title={NEBULA: A Spherical Representation for Panoramic Depth Estimation}, 
      author={Jerome Quenum and David Eigen and Michael Gormish},
      year={2026},
      eprint={2612.47882},
      archivePrefix={arXiv},
      primaryClass={cs.AI},
      url={https://arxiv.org/abs/2612.47882}, 
}
```
