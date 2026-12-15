import test from "node:test";
import assert from "node:assert/strict";
import {
  extractSvgColors,
  extractSvgTextNodes,
  listSvgLayers,
  reorderSvgLayer,
  replaceSvgColor,
  toggleSvgLayerVisibility,
  updateSvgTextNode,
} from "./svgLayers";
import { STARTER_LAYER_TEMPLATES } from "../data/salonData";

const sampleSvg = STARTER_LAYER_TEMPLATES[0].svg;

test("listSvgLayers discovers all semantic top-level <g> layers", () => {
  const layers = listSvgLayers(sampleSvg);
  assert.equal(layers.length, 5);
  assert.equal(layers[0].name, "Cream Backdrop");
  assert.equal(layers[0].visible, true);
  assert.equal(layers[4].name, "Sample Rate Callout");
});

test("toggleSvgLayerVisibility toggles display=none cleanly on and off", () => {
  const hidden = toggleSvgLayerVisibility(sampleSvg, 1);
  assert.equal(listSvgLayers(hidden)[1].visible, false);

  const restored = toggleSvgLayerVisibility(hidden, 1);
  assert.equal(listSvgLayers(restored)[1].visible, true);
});

test("reorderSvgLayer swaps adjacent <g> layers in stack order", () => {
  const movedUp = reorderSvgLayer(sampleSvg, 2, "up");
  const layers = listSvgLayers(movedUp);
  assert.equal(layers[1].id, "layer-botanical");
  assert.equal(layers[2].id, "layer-arch");

  const movedDown = reorderSvgLayer(movedUp, 1, "down");
  assert.equal(listSvgLayers(movedDown)[1].id, "layer-arch");
});

test("extractSvgTextNodes and updateSvgTextNode edit live <text> copy safely", () => {
  const texts = extractSvgTextNodes(sampleSvg);
  assert.ok(texts.length >= 5);
  assert.equal(texts[1].content, "Bridal Beauty");

  const edited = updateSvgTextNode(sampleSvg, 1, "Festive & Bridal");
  assert.equal(extractSvgTextNodes(edited)[1].content, "Festive & Bridal");
});

test("extractSvgColors and replaceSvgColor restyle palette hex codes", () => {
  const colors = extractSvgColors(sampleSvg);
  assert.ok(colors.some((c) => c.hex === "#C58F91"));

  const restyled = replaceSvgColor(sampleSvg, "#C58F91", "#8B626C");
  const updatedColors = extractSvgColors(restyled);
  assert.equal(
    updatedColors.some((c) => c.hex === "#C58F91"),
    false
  );
  assert.ok(updatedColors.some((c) => c.hex === "#8B626C"));
});
