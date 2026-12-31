// Overlay the visible pixels of the matching pose, including precomputed edge coverage.
// Inputs are same-size ImageData objects in Base, Cape, optional Props order.
function composeArzFit07(base, cape, props) {
  const output = new ImageData(new Uint8ClampedArray(base.data), base.width, base.height);
  for (const layer of [cape, props]) {
    if (!layer) continue;
    if (layer.width !== base.width || layer.height !== base.height) throw new Error("Mismatched layer size");
    for (let k = 0; k < output.data.length; k += 4) {
      if (layer.data[k + 3]) output.data.set(layer.data.subarray(k, k + 4), k);
    }
  }
  return output;
}
