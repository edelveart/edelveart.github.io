---
title: "Diophantine Ramblings on Truncated Tetrahedral Numbers and Elliptic Curves"
description: "Sixth ramble. I inject Diophantine equations into elliptic curves to deal with truncated tetrahedral numbers. Things get complicated and we call in SageMath."
pubDate: "November 03 2026"
heroImage: "ell-trun-tetra-notebook.webp"
badge: "lab notes"
updatedDate: "December 10 2026"
tags: [ "elliptic curves", "figurate numbers", "diophantine equations", "truncated tetrahedron", "sagemath", "number theory"]
---

Up through **note V** I'd had everything close at hand; now we'll see that we need to ask related tools for some braided rope. Today I'll only deal with the truncated tetrahedral numbers $\mathfrak{f}^3(n) = TS_3^3(n)$, on the associated elliptic curve, to solve the Diophantine equation as always over $\mathbb{Z}$. That is,

$$
E_{TS_3^3}: y^2 = \frac{x(23x^2-27x+10)}{6}.
$$

> To read this note the natural way, consult you must the [common preliminary note](https://edelveart.github.io/blog/diophantine-ramblings-on-centered-spatial-figurate-numbers-and-elliptic-curves/). That's where the origin of these ramblings lies, and also in the five previous notes. The star book: [*Figurate Numbers* (2012)](https://www.worldscientific.com/worldscibooks/10.1142/8188)
>
> To compute the sequences in the code snippets throughout my notes, use my library [FigurateNum on PyPI](https://pypi.org/project/figuratenum/)

Before we begin, you should know that I'll be considerably more succinct in my explanations, both to avoid redundancy with what we've already seen and for no good reason other than being in a hurry.

## The Affine Transformation into Homogeneous Coordinates

You generate the truncated tetrahedral numbers $TS_3^3(n)$ as shown below. Make sure to install it first with `pip install figuratenum`.

```python
from figuratenum import FigurateNum

truncated_tetrahedral = FigurateNum().truncated_tetrahedral()
print([next(truncated_tetrahedral) for _ in range(200)])
# [1, 16, 68, 180, 375, 676, 1106, 1688, 2445, 3400,
# 4576, 5996, 7683, 9660, 11950, 14576, 17561, 20928,
# 24700, 28900, 33551, 38676, 44298, 50440, 57125, ...]
```
Alright, the affine transformation $T$ (don't confuse it with the truncation) used to build a clone of $E_{TS_3^3}$ in Weierstraß form has fairly large entries. I worked it out over some time, verified it with code, and it's defined by the homogeneous coordinate matrix

$$
A_{TS_3^3} =  \begin{pmatrix}
138 & 0 & -54 \\
0 & 828 & 0 \\
0 & 0 & 1 \\
\end{pmatrix}
$$

which induces a change of variables on the rational points of the elliptic curve (it injectively sends across the integral points) as $x= \frac{X+54}{138}$,  $y = \frac{Y}{828}$. With a moment of algebraic inspiration, the substitution, carried halfway through, leaves us with the curve

$$
E'_{TS_3^3}: Y^2 = X^3 - 468X + 132192.
$$

> A quick but important remark: since every entry of $A_{TS_3^3}$ is an integer, this change of variables is enough, though not necessary, to guarantee that it never loses an integral point along the way, that is, every integral point of $E_{TS_3^3}$ lands on an integral point of $E'_{TS_3^3}$.
>
> The matrix is also invertible over $\mathbb{Q}$, so $T$ is a bijection between the rational points of both curves; a point of $E'_{TS_3^3}(\mathbb{Z})$ pulls back to an integral point of $E_{TS_3^3}$ exactly when it satisfies the congruence condition we'll use below as a modular filter. Together, these two facts are what let the exhaustive list of $E'_{TS_3^3}(\mathbb{Z})$ stand in for the exhaustive list of $E_{TS_3^3}(\mathbb{Z})$.

I'll go look it up right away in **LMFDB**, but this disheartening notice shows up straightaway

![Elliptic curve not found in LMFDB](ell-not-lmfdb.webp)

Well, since we still need to check its invariants, I'll bring out the ultra-percussive, pavement-breaking rotary hammer of elliptic curves. In plain and not-so-common words, we'll call on **SageMath**.

But first, the graph, which also shows that the discriminant is nonzero, tells us pictorially that this is indeed an elliptic curve.

![Elliptic curve of truncated tetrahedral numbers](ell-truncated-tetrahedral.webp)

## The Truncated Tetrahedrals with SageMath

To solve the unknown of not having a web page link to look up the curve's arithmetic details, it will be enough to run a few snippets inside a

- [`sagecell` on SageMath.org](https://sagecell.sagemath.org/).

The way SageMath operates is very intuitive, with **highly semantic method names** too.
I did a good part of the computational checks and `tests` for my other library on modular forms and elliptic curves, for algorithmically generating music in Sonic Pi, using SageMath (see [modular_forms on RubyGems](https://rubygems.org/gems/modular_forms)).

Alright then, I'll create an elliptic curve `EllipticCurve([A, B])` and ask it, pretty much like at a **restaurant, for the menu of its invariants**.

```py
E = EllipticCurve([-468, 132192])

print("Curve:", E)
print("Discriminant:", E.discriminant())
print("Conductor:", E.conductor()) # factorization: factor(E.conductor())
print("j-invariant:", E.j_invariant())

Emin = E.global_minimal_model()

print("\nMinimal model:")
print(Emin)
print("a-invariants:", Emin.ainvs())
```

What will come out on `console` is

```shell
Curve: Elliptic Curve defined by y^2 = x^3 - 468*x + 132192 over Rational Field
Discriminant: -7542520934400
Conductor: 12651840
j-invariant: -3796416/2525975

Minimal model:
Elliptic Curve defined by y^2 = x^3 - 468*x + 132192 over Rational Field
a-invariants: (0, 0, 0, -468, 132192)
```

I also included the **minimal model** to make sure **there's no** simpler equivalent model (with a smaller discriminant); because some curves that were indeed in LMFDB, when I looked them up by their coefficients, turned out to **reduce to smaller values** and thus to an equivalent elliptic curve (an accidental rhyme there, but I'll take it).

> Here I also tried the search directly with the conductor $N$ and with the $j$-invariant, but still nothing turned up.

## The Mordell–Weil Group of the Truncated Tetrahedrals

It's time to compute the Mordell–Weil group and, of course, the integral points. I'll throw in a bit of verification, even though it could be done without it.
I'll also always slip SageMath's own `QQ` identifier into the call, its built-in name for the field of rational numbers $\mathbb{Q}$, not to be confused with the mathematical symbol itself.
Nothing changes if I leave it out, but it's there to keep me mindful that we're working over the rationals.

```py
E = EllipticCurve(QQ, [-468, 132192])
# Rank
r = E.rank(proof=True)
print("Rank:", r)

# Generators of the free part
G = E.gens(proof=True)
print("Generators:", G)

# Certification of the generators
print("Generators certified:", E.gens_certain())

# Torsion subgroup
T = E.torsion_subgroup()
print("Torsion group:", T)
print("Torsion order:", T.order())
print("Torsion generators:", T.gens())
```

What you'll print out to `console` are points in homogeneous coordinates,

```py
Rank: 3
Generators: [(-44 : 260 : 1), (-24 : 360 : 1), (-8 : -368 : 1)]
Generators certified: True
Torsion group: Torsion Subgroup isomorphic to Z/2 associated to the Elliptic Curve defined by y^2 = x^3 - 468*x + 132192 over Rational Field
Torsion order: 2
Torsion generators: ((-54 : 0 : 1),)
```

There we go, with this, I can, and we can, now describe the group isomorphism for the curve that embodies the Diophantine equation I want to solve.
First, it has rank $r= 3$, a curiosity worth stating outright rather than as an aside, since it's the highest-rank curve I've run into up through this note.
Its generating points in the free part are $(-44,260), (-24,360)$ and $(-8,-368)$. It also carries the point $T= (-54,0)$ of order two ($2 T = \mathcal{O}$), which generates the torsion subgroup.
So the Mordell–Weil group threading the points together is
$$
E'_{TS_3^3}(\mathbb{Q}) \cong \mathbb{Z}^3 \oplus \mathbb{Z}/2\mathbb{Z}
$$

> I want to recall once more the idea behind this group. Let $P$ be any point with rational coordinates on the curve $E'$; then $P = n_1P_1 + n_2P_2 + n_3P_3 + T$, where each $n_j$ is an integer and that $T$ is a torsion point (either the identity $\mathcal{O}$ or $(-54,0)$). In fact, I'm now up to three different meanings for $T$.

## The Integral Points at Last

Finally, the section of the note you were surely waiting for. I'll compute all the integral points that SageMath spits out for our curve. Let me ask you,  is there a more expressive, more mathematical name for the method `E.integral_points`?

```py
E = EllipticCurve(QQ, [-468, 132192])

G = E.gens(proof=True)
assert E.gens_certain()

points = E.integral_points(
    both_signs=True,
    mw_base=G
)

print("E'(Z) = ", (points))
print("total points: ", len(points))
```

The list is relatively large compared to earlier curves, with a total of $\# E'_{TS_3^3}(\mathbb{Z}) = 39$ integral points. I'm copying the full list below, but you'll need to scroll all the way to the right to see it.

```py
E'(Z) =  [(-54 : 0 : 1), (-51 : -153 : 1), (-51 : 153 : 1), (-44 : -260 : 1), (-44 : 260 : 1), (-24 : -360 : 1), (-24 : 360 : 1), (-8 : -368 : 1), (-8 : 368 : 1), (6 : -360 : 1), (6 : 360 : 1), (18 : -360 : 1), (18 : 360 : 1), (42 : -432 : 1), (42 : 432 : 1), (61 : -575 : 1), (61 : 575 : 1), (84 : -828 : 1), (84 : 828 : 1), (93 : -945 : 1), (93 : 945 : 1), (126 : -1440 : 1), (126 : 1440 : 1), (222 : -3312 : 1), (222 : 3312 : 1), (436 : -9100 : 1), (436 : 9100 : 1), (594 : -14472 : 1), (594 : 14472 : 1), (774 : -21528 : 1), (774 : 21528 : 1), (1029 : -33003 : 1), (1029 : 33003 : 1), (2706 : -140760 : 1), (2706 : 140760 : 1), (3576 : -213840 : 1), (3576 : 213840 : 1), (38632 : -7593128 : 1), (38632 : 7593128 : 1)]
```

Perfect, but as in the previous notes, the affine map only guaranteed that points with integer coordinates get carried from $E$ over to $E'$; on this transformed curve there can be more such points which, integers as they are there, might not come back home as integers.
So we apply the modular filter $ X \equiv 84 \pmod{138}$ and, for the second coordinate, $Y \equiv 0 \pmod{828}$.

A bit repetitive, but I'll write practically all of it out again with the filters using the `%` operator, so it's easy to remember.

```py
E = EllipticCurve(QQ, [-468, 132192])

G = E.gens(proof=True)
assert E.gens_certain()

points = E.integral_points(
    both_signs=True,
    mw_base=G
)

print("Number of integral points of E':", len(points))

original_points = []

for P in points:
    X = ZZ(P[0])
    Y = ZZ(P[1])

    if (X + 54) % 138 == 0 and Y % 828 == 0:
        x = (X + 54) // 138
        y = Y // 828
        original_points.append((x, y))

print("Points passing the modular filter:", len(original_points))

for p in original_points:
    print(p)
```

To keep the note short, since we've already walked through this procedural framework many times, I also folded the inverse transformation $T^{-1}$, $(X, Y) \longmapsto \left(\frac{X+54}{138}, \frac{Y}{828}\right)$, into the code above (recall that $T$ is $X = 138x-54$, $Y=828y$).

$$
\begin{aligned}
E_{TS_3^3}(\mathbb{Z}) = \{&(0, 0), (1, -1), \\
& (1, 1), (2, -4), (2, 4),\\
& (6, -26), (6, 26), \\
& (20, -170), (20, 170)\}.
\end{aligned}
$$

Out of the $39$ integral points, only a subset of **nine points** $S \subseteq E'(\mathbb{Z})$ survived, and feeding them through $T^{-1}$ printed out the coordinates on the original curve $E_{TS_3^3}$.

## The Corollary

To close, it's worth recalling that the Diophantine equation I set out to solve, with integers $v$ and $w$, along this elliptic journey, is
$$
S_4(v) = TS_3^3(w).
$$

Since we already have the points listed, I square the $y$-coordinate, and we now have the following corollary (and yes, that one rhymed too, purely by accident):

> $\textbf{Proposition}$. The only numbers that are simultaneously truncated tetrahedral numbers $TS_3^3(w)$ and perfect squares $S_4(v)$ are $1$, $16$, $676$, and $28900$.
>

$\textbf{Proof}$. First, by Siegel's theorem, both sets of integral points, $E_{TS_3^3}(\mathbb{Z})$ and  $E'_{TS_3^3}(\mathbb{Z})$, are finite.
The proof then follows from the fact that $T$ has integer coefficients, which are enough to carry every integral point of $E$ into an integral point of $E'$, and from the exhaustive, certified list of $E'(\mathbb{Z})$ that SageMath computes via `integral_points`; filtering that list by the congruence condition above and applying $T^{-1}$ recovers $E(\mathbb{Z})$ exactly. $\square$

## Diophantine Boarding Pass

The Diophantine case of the truncated figurate number $TS_3^3(n)$ arrives right on time, just before lunch. For a moment, it gave me a bit of mental unease to see that I couldn't find this elliptic curve in LMFDB after computing its $j$-invariant with my other library and running the search again in the database of $L$-functions and modular forms, still without finding it. Since I already had `modular_forms` open, I thought,

> what would be the harm in expanding the toolkit to a fairly friendly and powerful interface, like SageMath is for elliptic curves $E/\mathbb{Q}$?

![Personal notebook - Elliptic Curve of Truncated Tetrahedral numbers](ell-trun-tetra-notebook.webp)
<figcaption class="not-prose text-neutral-content text-sm mb-8 text-center">
    <em>My graph-paper notebook as I recall some methods for invariants and groups of elliptic curves with SageMath.</em>
</figcaption>

This whole note VI has settled certain SageMath snippets into my Diophantine thinking, in such a way that, from here on, I'll keep reaching for the same potion for elliptic curves without a web page, right up to the present day.

<p class="text-xs">
  Translation from the original in Spanish (<a href="https://edelveart.github.io/es/blog/divagaciones-diofanticas-entre-numeros-tetraedricos-truncados-y-curvas-elipticas/">original</a>).
</p>
