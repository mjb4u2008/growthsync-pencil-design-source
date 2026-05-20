/** @schema 2.10 */
const bandHeight = 4;
const nodes = [];
for (let y = 0; y < pencil.height; y += bandHeight * 2) {
  nodes.push({
    type: "frame",
    x: 0,
    y,
    width: pencil.width,
    height: bandHeight,
    opacity: 0.38,
    fill: "$G:color/paper-warm",
  });
}
return nodes;
