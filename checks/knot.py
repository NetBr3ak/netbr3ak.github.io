"""Generate the hero engraving. Run with Python 3, redirect stdout to media/knot.svg."""
from math import atan2, cos, degrees, hypot, pi, sin

# Orthographic projection of a trefoil, cut into rings normal to its tangent.
def point(t):
    x = 56 * (sin(t) + 2 * sin(2*t))
    y = 56 * (cos(t) - 2 * cos(2*t))
    z = -78 * sin(3*t)
    return x, .94*y - .34*z, .34*y + .94*z

def ring(t):
    x, y, z = point(t)
    a, b, c = point(t + .001)
    angle = degrees(atan2(b-y,a-x)) + 90
    ratio = abs(c-z) / hypot(a-x,b-y,c-z)
    light = .5 + z/240
    return z, (f'<use href="#hoop" transform="translate({x:.1f} {y:.1f}) rotate({angle:.1f}) scale(1 {max(.015,ratio):.3f})" '
               f'stroke="hsl({184-14*light:.0f} 78% {26+50*light:.0f}%)"/>')

print('''<svg xmlns="http://www.w3.org/2000/svg" viewBox="-250 -250 500 500">
<style>
#coil { transform-origin: 0 0; animation: turn 68s linear infinite }
.trail { stroke: #b7fff1; stroke-linecap: round; animation: trace 14s linear infinite }
@keyframes trace { to { stroke-dashoffset: -1200 } }
@keyframes turn { to { transform:rotate(360deg) } }
@media (prefers-reduced-motion: reduce) { #coil, .trail { animation: none } }
</style>
<defs><circle id="hoop" r="52"/></defs>
<g id="coil" fill="none" stroke-width="1.15" stroke-opacity=".86">
<g transform="rotate(-24)">''')
for _, line in sorted(ring(i*pi/144) for i in range(288)):
    print(line)
# Three synchronized highlights move at constant arc length, including at the crossings.
rail = " ".join(f"{x:.1f},{y:.1f}" for x, y, _ in (point(i*pi/96) for i in range(192)))
print(f'<defs><path id="axis" d="M{rail}Z" pathLength="1200"/></defs>')
print('<use href="#axis" class="trail" stroke-width="7" stroke-dasharray=".1 399.9"/>')
print('<use href="#axis" class="trail" stroke-width="2.6" stroke-dasharray="46 354"/>')
print('</g></g></svg>')
