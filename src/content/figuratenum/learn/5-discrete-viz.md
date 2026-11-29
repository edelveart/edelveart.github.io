---
title: "Modular Patterns"
description: "Visualize figurate number sequences in modular arithmetic."
order: 5
---

`DiscreteViz` takes a figurate number sequence, reduces its values modulo $m$ (not to be confused with the number of sides; here, it defines the circular space), and draws the results as chords.
This class was inspired by [Rogelio Pérez Buendía (2025)](https://yoyontzin.substack.com/p/espirografos-orbitas-y-relojes).

```python
from figuratenum.figurate_viz import DiscreteViz

d = DiscreteViz()
d.visualize_plane(
    "polygonal",
    m=17, n_terms=330,
    circ_color="g", bg_color="k"
)
```

## Three methods, one per dimension

`visualize_plane` handles 2D sequences, `visualize_space` handles 3D, and `visualize_multidim` handles $k$-dimensional and generalized families.

<!-- <figure class="mb-8">
  <img
    src="/svg-ggb/five-dim-hyperoctahedron.webp"
    alt="Five dimensional hyperoctahedron"
    class="mx-auto max-w-full h-auto w-120"
  />
  <figcaption class="not-prose text-neutral-content text-sm mt-2 text-center">
    <em>A 5D hyperoctahedron (reproduce it using the code below)</em>
  </figcaption>
</figure> -->

![A 5D hyperoctahedron (reproduce it using the code below)](five-dim-hyperoctahedron.webp)
<figcaption class="not-prose text-neutral-content text-sm mb-8 text-center">
    <em>A 5D hyperoctahedron (reproduce it using the code below)</em>
</figcaption>

```python
d.visualize_space("icosahedral", n_terms=300)

d.visualize_multidim(
    "k_dim_hyperoctahedron",
    k=5, n_terms=704,
    circ_color="m", bg_color="k",
    ext_circle=True, rotate=-1
)
```

`visualize_multidim` takes `k` to select the dimension; all three take `m` instead, for sequences with an $m$-gonal shape.

## Interpretation

Symmetry in the orbit depends on the modulus $m$, not on the dimension of the family. For example, a 2D sequence can produce an irregular pattern under one $m$ and a spirograph-like pattern under another, and the same holds for $k$-dimensional sequences.

Trying different values of `n_terms` and `h_modulo` on the same sequence is the way to find where the structure shows up.

- See [Fundamentals - Modular structure](https://edelveart.github.io/figuratenum/fundamentals/) for a more detailed explanation.

## Parameters

- `figuratenum_name`: the sequence, passed positionally.
- `m`: m-gonal parameter, for sequences with that structure.
- `k`: dimension parameter (`visualize_multidim` only).
- `n_terms`: number of terms generated and plotted.
- `h_modulo`: the modulus $n$ for the circular mapping. Defaults to the sequence length.
- `circ_color`, `bg_color`, `num_color`: color of orbit edges, background, and position labels.
- `num_text`: whether numeric labels are drawn at each position.
- `ext_circle`: whether an outer reference circle is drawn.
- `rotate`: rotational offset applied to the layout.
- `show`: display immediately (default `True`) or return the figure unshown.
