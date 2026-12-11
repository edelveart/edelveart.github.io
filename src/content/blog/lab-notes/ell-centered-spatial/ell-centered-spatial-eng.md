---
title: "Diophantine Ramblings on Centered Spatial Figurate Numbers and Elliptic Curves"
description: "Fifth ramble. I inject Diophantine equations into elliptic curves to deal with centered figurate numbers associated with the Platonic solids (cube, dodecahedron, icosahedron, tetrahedron, and octahedron), plus, as a little bonus, the rhombic dodecahedra."
pubDate: "October 27 2026"
heroImage: "ell-centered-notebook.webp"
badge: "lab notes"
updatedDate: "December 10 2026"
tags: [ "elliptic curves", "figurate numbers", "diophantine equations", "centered platonic solids", "centered cube", "centered dodecahedron", "centered icosahedron",  "centered octahedron", "centered tetrahedron"]
---

**Centered spatial figurate numbers** contain a point at the core of their geometric makeup, with polyhedral layers growing outward from it, giving a slightly poetic gloss to the phrasing in Elena Deza and Michel Deza's book [*Figurate Numbers* (2012)](https://www.worldscientific.com/worldscibooks/10.1142/8188), on **page 120**.

I'll also follow the notation used there, which carries a little bar on top, that is,

$$
\bar{\mathfrak{f}}^k(n)
$$
to tell them apart from figurate numbers without that point (at $k=2$) or central ball. In this **note V** I'll cover **all the centered numbers** derived from the **Platonic solids**, and a bit more.

On the other hand, I'll change my presentation strategy and write the Diophantine equation directly in the section for each figurate number, which we'll extend in terms of $x \in \mathbb{Q}$ on the right-hand side, so as not to repeat the equation exactly as it appears in our main reference; so they'll take the form
$$
y^2 = \bar{\mathfrak{f}}^3(x).
$$

I'll likewise state the matrix representing the affine, or linear, automorphism $A_{\bar{\mathfrak{f}}^3}$, from which we can work out the change of variables in the base equation.

> To read this note the natural way, consult you must the [common preliminary note](https://edelveart.github.io/es/blog/divagaciones-diofanticas-entre-numeros-figurados-y-curvas-elipticas/). That's where the origin of these ramblings lies, and also in the three previous notes.
>
> To compute the sequences in the code snippets throughout my notes, use my library [`figuratenum` on PyPI](https://pypi.org/project/figuratenum/)

In **plain, everyday** words, I'll be fairly dry compared to the previous installments, and I'll repeat, parrot-fashion, the same proof argument.

## The Prime A in the Elliptic Curve of the Centered Cube Numbers

For a change of pace at the start, I'll briefly contradict what I warned about in the preamble. The problem we'll try to solve is given by the Diophantine equation
$$
S_4(v) = \bar{C}(w).
$$

The associated nonsingular elliptic curve (we already took this for granted in the previous note) is defined as
$$
E_{\bar{C}}: y^2 = (2x - 1)(x^2 - x + 1).
$$

```python
from figuratenum import FigurateNum

centered_cube = FigurateNum().centered_cube()
print([next(centered_cube) for _ in range(20)])
# [1, 9, 35, 91, 189, 341, 559, 855, 1241, 1729, 2331,
# 3059, 3925, 4941, 6119, 7471, 9009, 10745, 12691, 14859]
```

- The tenth centered cube number $\bar{C}(10) = 1729$ coincides with the [Hardy-Ramanujan number](https://mathworld.wolfram.com/Hardy-RamanujanNumber.html). I noticed this observation yesterday, thanks to some jokes and conversations with a musician friend of mine a while back.

The transformation $T$ we need to bring this into Weierstraß form is represented in homogeneous coordinates by the matrix

$$
A_{\bar{C}} = \begin{pmatrix}
2 & 0 & -1 \\
0 & 2 & 0 \\
0 & 0 & 1 \\
\end{pmatrix}
$$

That transformation (very similar to the one for the *Stella Octangula*, except for the $-1$ translation) induces a change of variables, and we substitute $x= \frac{X+1}{2}$ and $y=\frac{Y}{2}$ into the base curve, which drops us off at the elliptic curve stop

$$
E'_{\bar{C}}:  Y^2 = X^3 + 3X,
$$
with Mordell-Weil group over the rationals isomorphic to $ \mathbb{Z} \oplus \mathbb{Z}/{2}\mathbb{Z}$ and discriminant $\Delta_E = -1728$.

> A quick but important remark, good for every curve in this note: since every entry of $A_{\bar{C}}$, and of every matrix $A$ we use from here on, is an integer, each of these changes of variables is enough, though not necessary, to guarantee that no integral point gets lost along the way, that is, every integral point of the original curve lands on an integral point of the transformed one.
>
> Each matrix is also invertible over $\mathbb{Q}$, so $T$ is a bijection between the rational points of both curves; a point of $E'(\mathbb{Z})$ pulls back to an integral point of $E$ exactly when it satisfies the congruence condition we use below as a modular filter. Together, these two facts are what let the exhaustive list of $E'(\mathbb{Z})$ stand in, every time, for the exhaustive list of $E(\mathbb{Z})$.

![Elliptic curve associated with centered cubic numbers](ell-centered-cubic-and-dodecahedral.webp)

From the record at [LMFDB label 288.a2 | Cremona label 288a1](https://www.lmfdb.org/EllipticCurve/Q/288/a/2) we then extract the integral points

$$
\begin{aligned}
E'_{\bar{C}} (\mathbb{Z}) = \{&(0, 0), (1, 2), (1, -2), (3, 6), \\
&(3, -6), (12, 42), (12, -42)\},
\end{aligned}
$$
which, under the modular filter
$$
X \equiv 1 \pmod{2}, \quad Y \equiv 0 \pmod{2}
$$

and the inverse transformation $T^{-1}$, leave us with the integral points on the original curve

$$
E_{\bar{C}}(\mathbb{Z}) = \{(1, \pm 1), (2, \pm 3)\}.
$$

> $\textbf{Proposition}$. The only numbers that are simultaneously centered cube numbers $\bar{C}(w)$ and perfect squares $S_4(v)$ are $1$ and $9$.

This follows from Siegel's theorem, from the fact that $T$'s integer coefficients are enough to carry every integral point of $E$ into an integral point of $E'$, and from the exhaustive list of $E'(\mathbb{Z})$ in LMFDB; filtering that list by the congruence condition above and applying $T^{-1}$ recovers $E(\mathbb{Z})$ exactly. $\square$

## Two Squared in the Elliptic Curve of the Rhombic Dodecahedral Numbers

The Diophantine equation, in elliptic-curve form, for the rhombic dodecahedral numbers over the rationals is defined as

$$
E_{RD}: y^2 = 4x^3 - 6x^2 + 4x - 1.
$$

```python
from figuratenum import FigurateNum

rhombic_dodecahedral = FigurateNum().rhombic_dodecahedral()
print([next(rhombic_dodecahedral) for _ in range(20)])

# [1, 15, 65, 175, 369, 671, 1105, 1695, 2465, 3439, 4641,
# 6095, 7825, 9855, 12209, 14911, 17985, 21455, 25345, 29679]
```

To transform this into a Weierstraß cubic, we use the matrix associated with the invertible affine transformation $T$ in homogeneous coordinates
$$
A_{RD} = \begin{pmatrix}
4 & 0 & -2 \\
0 & 4 & 0 \\
0 & 0 & 1 \\
\end{pmatrix}
$$

On that note, $A_{RD}$ induces the change of variables $x= \frac{X+2}{4}$ and $y = \frac{Y}{4}$. By direct substitution we find the transformed elliptic curve

$$
E'_{RD}: Y^2 = X^3 + 4X,
$$

which is indexed under [LMFDB label 32.a4 | Cremona label 32a1](https://www.lmfdb.org/EllipticCurve/Q/32/a/4). The curious thing is that its **Mordell-Weil group has no free part** at all, that is, it has rank $r=0$ and is isomorphic only to the cyclic group $\mathbb{Z}/4\mathbb{Z}$. It also has only three integral points, $(0, 0)$ and $(2, \pm 4)$.

![Elliptic curve associated with rhombic dodecahedral numbers](ell-centered-rd.webp)

Right, the corresponding modular filter is $X \equiv 2 \bmod{4}$, $Y \equiv 0 \bmod{4}$, and the inverse transformation leaves only the points
$$
E_{RD}(\mathbb{Z}) = \{(1, 1), (1, -1)\}.
$$

> $\textbf{Proposition}$. $1$ is the only number that is simultaneously a rhombic dodecahedral number $RD(w)$ and a perfect square $S_4(v)$.

$\textbf{Proof}$. The proof rests on Siegel's theorem, on the fact that $T$'s integer coefficients are enough to carry every integral point of $E$ into an integral point of $E'$, and on the exhaustive list of $E'(\mathbb{Z})$ in LMFDB; filtering that list by the congruence condition above and applying $T^{-1}$ recovers $E(\mathbb{Z})$ exactly. $\square$

## The Elliptic Curve of the Hauy Rhombic Dodecahedral Numbers

The corresponding Diophantine equation, in base elliptic-curve form, is the model

$$
E_{RD_H}: y^2 = (2x - 1)(8x^2 - 14x + 7).
$$

```python
from figuratenum import FigurateNum

hauy_rhombic_dodecahedral = FigurateNum().hauy_rhombic_dodecahedral()
print([next(hauy_rhombic_dodecahedral) for _ in range(20)])

# [1, 33, 185, 553, 1233, 2321, 3913, 6105, 8993, 12673, 17241, 22793,
# 29425, 37233, 46313, 56761, 68673, 82145, 97273, 114153]
```

The matrix associated with the affine automorphism $T$ that I found to transform this into Weierstraß form, with both coefficients $A$ and $B$ nonzero, was

$$
A_{RD_H} =
\begin{pmatrix}
4 & 0 & -3 \\
0 & 2 & 0 \\
0 & 0 & 1 \\
\end{pmatrix}
$$

The induced change of variables for both curves is $x= \frac{X+3}{4}, y = \frac{Y}{2}$. This finally produces the elliptic equation

$$
E'_{RD_H}: Y^2 = X^3 + X + 2,
$$

whose Mordell-Weil group also has rank $0$ in the free part, with a cyclic torsion subgroup, that is, $E'_{RD_H}(\mathbb{Q}) \cong \mathbb{Z}/4\mathbb{Z}$, with the point $(1, 2)$ of order $4$, according to [LMFDB label 56.a4 | Cremona label 56a1](https://www.lmfdb.org/EllipticCurve/Q/56/a/4). So $E'_{RD_H}$ has a total of three integral points, $(-1, 0)$ and $(1, \pm 2)$.

![Elliptic curve associated with hauy rhombic dodecahedral numbers](ell-centered-rd-hauy.webp)

There we go, the filter we need to get back to all the points of our base equation is $X \equiv 1 \bmod{4}$, $Y \equiv 0 \bmod{2}$. After applying the inverse of $T$, we're left with only the points

$$
E_{RD_H}(\mathbb{Z}) = \{(1, \pm 1)\}.
$$

> $\textbf{Proposition}$. $1$ is the only number that is simultaneously a *Hauy rhombic dodecahedral number* $RD_H(w)$ and a perfect square $S_4(v)$.

$\textbf{Proof}$. The proof rests on Siegel's theorem, on the fact that $T$'s integer coefficients are enough to carry every integral point of $E$ into an integral point of $E'$, and on the exhaustive list of $E'(\mathbb{Z})$ in LMFDB; filtering that list by the congruence condition above and applying $T^{-1}$ recovers $E(\mathbb{Z})$ exactly. $\square$

## We Repeat an Elliptic Curve for the Centered Dodecahedral Numbers

The corresponding Diophantine equation, in its cubic form, is given by

$$
\begin{aligned}
E_{\bar{D}}: \quad y^2 &= (2x - 1)(3x^2 - 3x + 1) \\
&= 6x^3 - 9x^2 + 5x - 1
\end{aligned}
$$

```python
from figuratenum import FigurateNum

centered_dodecahedron = FigurateNum().centered_dodecahedron()
print([next(centered_dodecahedron) for _ in range(20)])

# [1, 21, 95, 259, 549, 1001, 1651, 2535, 3689, 5149, 6951, 9131,
# 11725, 14769, 18299, 22351, 26961, 32165, 37999, 44499]
```

Let's consider the invertible matrix representing the affine transformation in homogeneous coordinates
$$
A_{\bar{D}} =
\begin{pmatrix}
6 & 0 & -3 \\
0 & 6 & 0 \\
0 & 0 & 1 \\
\end{pmatrix}
$$
which induces the change of variables on the curve $x= \frac{X+3}{6}$ and $y =\frac{Y}{6}$. With this set of variables we get the elliptic curve in Weierstraß form

$$
E'_{\bar{D}}: Y^2 = X^3 + 3X,
$$

indexed at [LMFDB label 288.a2 | Cremona label 288a1](https://www.lmfdb.org/EllipticCurve/Q/288/a/2), with Mordell-Weil group isomorphic, over $\mathbb{Q}$, to $\mathbb{Z} \oplus \mathbb{Z}/2\mathbb{Z}$.

![Elliptic curve associated with centered dodecahedral numbers](ell-centered-cubic-and-dodecahedral.webp)

> Observation: the Diophantine equations for both $\bar{C}(n)$ and $\bar{D}(n)$ have the same associated elliptic curve.

Let me go ahead and copy the recorded integral points

$$
\begin{aligned}
E'_{\bar{D}}(\mathbb{Z}) = \{&(0, 0), (1, 2), (1, -2), (3, 6), \\
&(3, -6), (12, 42), (12, -42)\}.
\end{aligned}
$$

To these integral points we apply the modular filter $ X \equiv 3 \bmod{6}, Y \equiv 0 \bmod{6}$, and then the transformation $T^{-1}$, leaving us with the points on our original curve

$$
E_{\bar{D}}(\mathbb{Z}) = \{ (1, 1), (1, -1) \}.
$$

> $\textbf{Proposition}$. $1$ is the only number that is simultaneously a centered dodecahedral number $\bar{D}(w)$ and a perfect square $S_4(v)$.

$\textbf{Proof}$. The proof rests on Siegel's theorem, on the fact that $T$'s integer coefficients are enough to carry every integral point of $E$ into an integral point of $E'$, and on the exhaustive list of $E'(\mathbb{Z})$ in LMFDB; filtering that list by the congruence condition above and applying $T^{-1}$ recovers $E(\mathbb{Z})$ exactly. $\square$

## Here Comes the Elliptic Curve of the Centered Icosahedral Numbers

The Diophantine equation for centered icosahedral numbers over $\mathbb{Q}$ can be expressed as

$$
E_{\bar{I}}: y^2 = \frac{(2x - 1) (5x^2 - 5x+ 3)}{3}
$$

```python
from figuratenum import FigurateNum

centered_icosahedron = FigurateNum().centered_icosahedron()
print([next(centered_icosahedron) for _ in range(20)])

# [1, 13, 55, 147, 309, 561, 923, 1415, 2057, 2869, 3871, 5083,
# 6525, 8217, 10179, 12431, 14993, 17885, 21127, 24739]
```

The homogeneous matrix that induces the change of variables, restricted to the curve, has multiples of 3 as entries

$$
A_{\bar{I}} =
\begin{pmatrix}
30 & 0 & -15 \\
0 & 90 & 0 \\
0 & 0 & 1 \\
\end{pmatrix}
$$

The change of variables I need now is $x = \frac{X+15}{30}$ and $y=\frac{Y}{90}$; applying it to our original curve, we arrive at the Weierstraß form

$$
E'_{\bar{I}}: Y^2 = X^3 + 315X.
$$

![Elliptic curve associated with centered icosahedral numbers](ell-centered-icosahedral.webp)

Looking at [LMFDB label 352800.ge2  | Cremona label 352800ge1 ](https://www.lmfdb.org/EllipticCurve/Q/352800/ge/2), its Mordell-Weil group over the rationals turns out to be isomorphic to $\mathbb{Z} \oplus \mathbb{Z}/ 2\mathbb{Z}$.

Let's go on. Here are its seven integral points

$$
\begin{aligned}
E'_{\bar{I}}(\mathbb{Z}) = \{&(0, 0), (15, 90), (15, -90), \\
&(21, 126), (21, -126), \\
&(1260, 44730), (1260, -44730)\}.
\end{aligned}
$$

To recover the integral points of our curve $E_{\bar{I}}$, we impose the congruence filter $X \equiv 15 \bmod{30}$ and $Y \equiv 0 \bmod{90}$. Finally, we run the inverse transformation on it, and we're left with the only points that survive

$$
E_{\bar{I}}(\mathbb{Z}) = \{(1, 1), (1, -1)\}.
$$

> $\textbf{Proposition}$. $1$ is the only number that is simultaneously a centered icosahedral number $\bar{I}(w)$ and a perfect square $S_4(v)$.

$\textbf{Proof}$. The proof rests on Siegel's theorem, on the fact that $T$'s integer coefficients are enough to carry every integral point of $E$ into an integral point of $E'$, and on the exhaustive list of $E'(\mathbb{Z})$ in LMFDB; filtering that list by the congruence condition above and applying $T^{-1}$ recovers $E(\mathbb{Z})$ exactly. $\square$

## Anomalous Cases

The **last four** equations, $E_{RD}, E_{RD_H}, E_{\bar{D}}, E_{\bar{I}}$, have all turned out to have a trivial result over $\mathbb{Z}$, namely $1$. Recall that with the cube numbers $E_{C}$ from the previous note, which formed a cubic with a cusp-type singular point $P=(0,0)$ (where the partial derivatives $\partial_x, \partial_y$ vanish simultaneously), we also got an anomalous result (infinitely many solutions, instead of just $1$).

## From No Triangle to the Elliptic Curve of the Centered Tetrahedron

Just as we did above, we express the cubic function derived from the Diophantine equation for the centered tetrahedral numbers as

$$
E_{\bar{S}_3^3}: y^2  = \frac{(2x - 1) (x^2 - x + 3)}{3} .
$$

```python
from figuratenum import FigurateNum

centered_tetrahedron = FigurateNum().centered_tetrahedron()
print([next(centered_tetrahedron) for _ in range(20)])

# [1, 5, 15, 35, 69, 121, 195, 295, 425, 589, 791, 1035, 1325,
# 1665, 2059, 2511, 3025, 3605, 4255, 4979]
```

The matrix we need to put the equation into Weierstraß form, with $A, B$, is
$$
A_{\bar{S}_3^3}  =
\begin{pmatrix}
6 & 0 & -3 \\
0 & 18 & 0 \\
0 & 0 & 1 \\
\end{pmatrix}
$$

It represents an affine automorphism in homogeneous coordinates in $\operatorname{GL}(3, \mathbb{Q})$. On the curves, we have the changes of variables $x = \frac{X+3}{6}$, $y = \frac{Y}{18}$. Substituting it all in, the good old textbook-algebra way, we get the curve

$$
E'_{\bar{S}_3^3}: Y^2 = X^3 +99X,
$$
whose [LMFDB label 34848.m2 | Cremona label 34848l1](https://www.lmfdb.org/EllipticCurve/Q/34848/m/2) has a Mordell-Weil group with a free part of rank $r=2$,
$$
E'_{\bar{S}_3^3}(\mathbb{Q}) \cong \mathbb{Z} \oplus \mathbb{Z} \oplus \mathbb{Z}/{2}\mathbb{Z}.
$$

![Elliptic curve associated with centered tetrahedral numbers](ell-centered-tetrahedral.webp)

Now the list of integral points is a bit longer than anything we've seen so far in this note,
$$
\begin{aligned}
E'_{\bar{S}_3^3}(\mathbb{Z}) = \{&(0, 0), (1, 10), (1, -10), \\
&(3, 18), (3, -18), \\
&(12, 54), (12, -54), \\
&(33, 198), (33, -198), \\
&(49, 350), (49, -350),\\
&(99, 990), (99, -990), \\
&(192, 2664), (192, -2664)\}.
\end{aligned}
$$

The filter for the integral noise has to satisfy the conditions $X \equiv 3 \bmod{6}$ and $Y \equiv 0 \bmod{18}$. The only points left after the modular filtering, on our original curve, are

$$
E_{\bar{S}_3^3}(\mathbb{Z}) = \{ (1, \pm 1), (6, \pm 11), (17, \pm 55)\}.
$$
That's **six points** in total, that is, three figurate numbers satisfying the solution of our Diophantine equation behind all this ellipticity.

> $\textbf{Proposition}$. The only numbers that are simultaneously centered tetrahedral numbers $\bar{S}_3^3(w)$ and perfect squares $S_4(v)$ are $1$, $121$, and $3025$.

$\textbf{Proof}$. The proof rests on Siegel's theorem, on the fact that $T$'s integer coefficients are enough to carry every integral point of $E$ into an integral point of $E'$, and on the exhaustive list of $E'(\mathbb{Z})$ in LMFDB; filtering that list by the congruence condition above and applying $T^{-1}$ recovers $E(\mathbb{Z})$ exactly. $\square$

## Pi Radians in the Elliptic Curve of the Centered Octahedral Numbers

We've reached the last figurate number in this note. I represent the Diophantine equation for squares and centered octahedral numbers over the rationals as
$$
E_{\bar{O}}: y^2 = \frac{(2  x - 1)  (2  x^2 -2x  +3)}{3}
$$

```python
from figuratenum import FigurateNum

centered_octahedron = FigurateNum().centered_octahedron()
print([next(centered_octahedron) for _ in range(20)])

# [1, 7, 25, 63, 129, 231, 377, 575, 833, 1159, 1561, 2047,
# 2625, 3303, 4089, 4991, 6017, 7175, 8473, 9919]
```

I wrote, in homogeneous coordinates, the matrix associated with the bijective affine morphism $T$ from $\mathbb{Q}^2$ to $\mathbb{Q}^2$ that will induce the change of variables

$$
A_{\bar{O}} =
\begin{pmatrix}
12 & 0 & -6 \\
0 & 36 & 0 \\
0 & 0 & 1 \\
\end{pmatrix}
$$
and it belongs to $\operatorname{GL}(3, \mathbb{Q})$. We then solve for $x = \frac{X+6}{12}$ and $y = \frac{Y}{36}$. We substitute through some algebraic manipulation, and we get the equation of the elliptic curve, with at least the same integral points as $E_{\bar{O}}$, given by

$$
E'_{\bar{O}}: Y^2  = X^3 + 180X.
$$

![Elliptic curve associated with centered octahedral numbers](ell-centered-octahedral.webp)

The record in the database for all these notes points to [LMFDB label 7200.y2 |Cremona label 7200q2](https://www.lmfdb.org/EllipticCurve/Q/7200/y/2). In particular, its Mordell-Weil group has rank $1$ in the free part and a cyclic subgroup, Mazur-style, in the simplest form
$$
E'_{\bar{O}}(\mathbb{Q}) \cong \mathbb{Z} \oplus \mathbb{Z}/{2}\mathbb{Z}
$$

The integral points that show up over the integers are

$$
\begin{aligned}
E'_{\bar{O}}(\mathbb{Z}) = \{&(0, 0), (4, 28), (4, -28),  \\
&(6, 36), (6, -36), \\
&(30, 180), (30, -180), \\
&(45, 315), (45, -315), \\
&(1014, 32292),\\
& (1014, -32292)\}.
\end{aligned}
$$

Once again, the mandatory divisibility filters to bring both coordinates back to integers on the base curve are $X \equiv 6 \bmod{12}$, $Y \equiv 0 \bmod{36}$. Then, transforming via $T^{-1}$, we get **six** integral **points**,

$$
E_{\bar{O}}(\mathbb{Z}) = \{(1, \pm 1), (3, \pm 5), (85, \pm 897) \}.
$$
Which means there are also three figurate numbers in total that satisfy the Diophantine equation, just like with the centered tetrahedral numbers.

> $\textbf{Proposition}$. The only numbers that are simultaneously centered octahedral numbers $\bar{O}(w)$ and perfect squares $S_4(v)$ are $1$, $25$, and $804609$.

$\textbf{Proof}$. The proof rests on Siegel's theorem, on the fact that $T$'s integer coefficients are enough to carry every integral point of $E$ into an integral point of $E'$, and on the exhaustive list of $E'(\mathbb{Z})$ in LMFDB; filtering that list by the congruence condition above and applying $T^{-1}$ recovers $E(\mathbb{Z})$ exactly. $\square$

## A Sporadic Closure

So I don't forget, the rank $r$ of the free part deserves its own comment. I wasn't expecting to go all the way from rank $0$ to a curve of rank $2$. On that front, the Mordell-Weil groups mostly clustered around the direct-sum structure $\mathbb{Z} \oplus \mathbb{Z}/2\mathbb{Z}$, in four of the seven figurate numbers.

![Notebook - Mordell-Weil groups](ell-centered-notebook.webp)
<figcaption class="not-prose text-neutral-content text-sm mb-8 text-center">
    <em>A page from my graph-paper notebook as I sort out the Mordell-Weil groups.</em>
</figcaption>

Before wrapping up, I want to close this **note V of mine** with a little musical hideaway of its own. I used nothing but affine transformations $T$ to set up bijections between points of $E_{\mathfrak{f}}$ and $E'_{\mathfrak{f}^k}$ over the rationals.
But if we consider that $T$ moves between moduli spaces over rings where congruences naturally live (this is why I said modular filter and not simply divisibility), these turn out to be steadily useful for describing harmonic and contrapuntal objects.

> And speaking of whys, there's a simple bijective $T$ on $\mathbb{Z}/12\mathbb{Z}$ that sends consonant intervals to dissonant ones and vice versa. It was a beautiful discovery by G. Mazzola.

That's it for this dotted-note afternoon. How long does an afternoon last if I add a dot to it?

<p class="text-xs">
  Translation from the original in Spanish (<a href="https://edelveart.github.io/es/blog/divagaciones-diofanticas-entre-numeros-figurados-centrados-espaciales-y-curvas-elipticas/">original</a>).
</p>


