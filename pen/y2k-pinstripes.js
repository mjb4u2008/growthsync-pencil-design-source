/**
 * @schema 2.10
 * @input lineColor: color = #0B0B12
 * @input lineOpacity: number = 0.08
 * @input spacing: number = 3
 */
const nodes = [];
for (let y = 0; y < pencil.height; y += pencil.input.spacing) {
  nodes.push({
    type: "frame",
    x: 0,
    y,
    width: pencil.width,
    height: 1,
    opacity: pencil.input.lineOpacity,
    fill: pencil.input.lineColor,
  });
}
return nodes;
