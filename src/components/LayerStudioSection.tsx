import { FormEvent, useMemo, useState } from "react";
import DOMPurify from "dompurify";
import {
  ArrowDown,
  ArrowUp,
  Download,
  Eye,
  EyeOff,
  Layers,
  Loader2,
  Palette,
  RotateCcw,
  Type as TypeIcon,
  Wand2,
} from "lucide-react";
import { BRAND_SWATCHES, STARTER_LAYER_TEMPLATES } from "../data/salonData";
import {
  extractSvgColors,
  extractSvgTextNodes,
  listSvgLayers,
  reorderSvgLayer,
  replaceSvgColor,
  toggleSvgLayerVisibility,
  updateSvgTextNode,
} from "../utils/svgLayers";

type InspectorTab = "layers" | "text" | "colors";

export function LayerStudioSection() {
  const [selectedTemplateId, setSelectedTemplateId] = useState<string>(
    STARTER_LAYER_TEMPLATES[0].id
  );
  const [svgSource, setSvgSource] = useState<string>(STARTER_LAYER_TEMPLATES[0].svg);
  const [baseSvg, setBaseSvg] = useState<string>(STARTER_LAYER_TEMPLATES[0].svg);
  const [activeTab, setActiveTab] = useState<InspectorTab>("layers");

  // Server Nano Banana 3 layered SVG generation state
  const [prompt, setPrompt] = useState<string>(
    "Create an Indian bridal beauty studio price card with botanical arch frame, headline 'Bridal Morning Packages', and sample starting rate ₹7,999."
  );
  const [aspectRatio, setAspectRatio] = useState<"4:3" | "1:1" | "3:4" | "16:9">("4:3");
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationError, setGenerationError] = useState<string | null>(null);
  const [generationNote, setGenerationNote] = useState<string | null>(null);
  const [exportNotice, setExportNotice] = useState<string | null>(null);

  const sanitizedSvg = useMemo(() => {
    return DOMPurify.sanitize(svgSource, {
      USE_PROFILES: { svg: true },
      ADD_ATTR: ["data-layer-name"],
    });
  }, [svgSource]);

  const layers = useMemo(() => listSvgLayers(sanitizedSvg), [sanitizedSvg]);
  const textNodes = useMemo(() => extractSvgTextNodes(sanitizedSvg), [sanitizedSvg]);
  const colors = useMemo(() => extractSvgColors(sanitizedSvg), [sanitizedSvg]);

  const handleSelectStarter = (templateId: string) => {
    const template = STARTER_LAYER_TEMPLATES.find((t) => t.id === templateId);
    if (!template) return;
    setSelectedTemplateId(template.id);
    setSvgSource(template.svg);
    setBaseSvg(template.svg);
    setGenerationError(null);
    setGenerationNote(null);
  };

  const handleToggleLayer = (layerIndex: number) => {
    setSvgSource((prev) => toggleSvgLayerVisibility(prev, layerIndex));
  };

  const handleMoveLayer = (layerIndex: number, direction: "up" | "down") => {
    setSvgSource((prev) => reorderSvgLayer(prev, layerIndex, direction));
  };

  const handleUpdateText = (textIndex: number, nextValue: string) => {
    setSvgSource((prev) => updateSvgTextNode(prev, textIndex, nextValue));
  };

  const handleReplaceColor = (fromHex: string, toHex: string) => {
    setSvgSource((prev) => replaceSvgColor(prev, fromHex, toHex));
  };

  const handleResetEdits = () => {
    setSvgSource(baseSvg);
    setExportNotice(null);
  };

  const handleExportSvg = () => {
    const cleanOutput = DOMPurify.sanitize(svgSource, {
      USE_PROFILES: { svg: true },
    });
    const blob = new Blob([cleanOutput], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `glow-and-grace-${selectedTemplateId || "layered-graphic"}.svg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setExportNotice("Exported editable .svg file.");
  };

  const handleGenerateLayeredSvg = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = prompt.trim();
    if (!trimmed) {
      setGenerationError("Please describe the salon graphic you want to create.");
      return;
    }

    setIsGenerating(true);
    setGenerationError(null);
    setGenerationNote(null);
    setExportNotice(null);

    try {
      const response = await fetch("/api/layers/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: trimmed, aspectRatio }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        setGenerationError(
          typeof data?.error === "string"
            ? data.error
            : "Could not generate a layered SVG right now. Please check your Gemini API key in Settings > Secrets."
        );
        return;
      }

      if (typeof data?.svg === "string" && data.svg.trim().length > 0) {
        const safeSvg = DOMPurify.sanitize(data.svg, {
          USE_PROFILES: { svg: true },
        });
        setSelectedTemplateId("generated-svg");
        setSvgSource(safeSvg);
        setBaseSvg(safeSvg);
        setGenerationNote(
          "Generated a new editable layered SVG. Use the inspector to toggle layers, edit copy, restyle colours, or export .svg."
        );
      } else {
        setGenerationError("No editable SVG layers were returned by the model.");
      }
    } catch {
      setGenerationError(
        "Unable to reach the layer generation server. Please try again in a moment."
      );
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <section
      id="layer-studio"
      aria-labelledby="layer-studio-heading"
      className="border-b border-[#E6DBD2] bg-[#FFFFFF]"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8B626C]">
              Editable Brand Collateral Studio
            </p>
            <h2
              id="layer-studio-heading"
              className="mt-3 font-serif text-3xl font-semibold text-[#292526] sm:text-4xl"
            >
              Customise Layered Salon Cards &amp; Rate Menus
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5C5456] sm:text-base">
              Toggle and reorder artwork layers, edit text live, restyle palette colours and
              export crisp SVG files—or generate brand-new layered SVG graphics on the
              server with Nano Banana 3.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 lg:flex-nowrap lg:shrink-0">
            {STARTER_LAYER_TEMPLATES.map((template) => {
              const isSelected = selectedTemplateId === template.id;
              return (
                <button
                  key={template.id}
                  type="button"
                  onClick={() => handleSelectStarter(template.id)}
                  className={`min-h-[40px] rounded-sm px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.11em] transition-colors whitespace-nowrap shrink-0 ${
                    isSelected
                      ? "bg-[#8B626C] text-white"
                      : "border border-[#E6DBD2] bg-[#F7F1EA] text-[#292526] hover:border-[#C58F91]"
                  }`}
                >
                  {template.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Workspace: Live Canvas + Layer Inspector */}
        <div className="mt-9 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Live Sanitized SVG Preview & Generation Prompt */}
          <div className="flex flex-col gap-5 lg:col-span-7">
            <div className="overflow-hidden rounded-sm border border-[#E6DBD2] bg-[#F7F1EA] p-4 sm:p-6">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#5C5456]">
                <span className="font-semibold uppercase tracking-[0.12em] text-[#8B626C]">
                  Live Editable SVG Canvas · {layers.length} Layers
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleResetEdits}
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-sm border border-[#E6DBD2] bg-white px-3 py-1.5 text-xs font-medium text-[#292526] hover:border-[#C58F91]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    Reset
                  </button>
                  <button
                    type="button"
                    onClick={handleExportSvg}
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-sm bg-[#8B626C] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#754F59]"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    Export .SVG
                  </button>
                </div>
              </div>

              <div
                data-testid="svg-layer-canvas"
                className="flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-[2px] border border-[#E6DBD2] bg-white [&>svg]:h-full [&>svg]:w-full"
                dangerouslySetInnerHTML={{ __html: sanitizedSvg }}
              />

              {exportNotice && (
                <p
                  role="status"
                  aria-live="polite"
                  className="mt-3 text-xs font-medium text-[#8B626C]"
                >
                  {exportNotice}
                </p>
              )}
            </div>

            {/* Server-Side Nano Banana 3 Layered SVG Generator */}
            <form
              onSubmit={handleGenerateLayeredSvg}
              className="rounded-sm border border-[#E6DBD2] bg-[#F7F1EA]/65 p-5"
            >
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                <label
                  htmlFor="layer-prompt-input"
                  className="text-xs font-semibold uppercase tracking-[0.14em] text-[#292526]"
                >
                  Generate New Layered SVG (Nano Banana 3)
                </label>
                <div className="flex items-center gap-2">
                  <label
                    htmlFor="layer-aspect-select"
                    className="text-xs text-[#5C5456]"
                  >
                    Ratio
                  </label>
                  <select
                    id="layer-aspect-select"
                    value={aspectRatio}
                    onChange={(e) =>
                      setAspectRatio(e.target.value as "4:3" | "1:1" | "3:4" | "16:9")
                    }
                    className="min-h-[36px] rounded-sm border border-[#E6DBD2] bg-white px-2.5 py-1 text-xs text-[#292526]"
                  >
                    <option value="4:3">4:3 Card</option>
                    <option value="1:1">1:1 Square</option>
                    <option value="3:4">3:4 Poster</option>
                    <option value="16:9">16:9 Banner</option>
                  </select>
                </div>
              </div>

              <div className="mt-3 flex flex-col gap-3 sm:flex-row">
                <input
                  id="layer-prompt-input"
                  type="text"
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="Describe a salon promo card, menu header, or bridal invite..."
                  className="min-h-[44px] flex-1 rounded-sm border border-[#E6DBD2] bg-white px-3.5 py-2 text-sm text-[#292526] placeholder:text-[#5C5456]/60 focus:border-[#8B626C]"
                />
                <button
                  type="submit"
                  disabled={isGenerating}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm bg-[#8B626C] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#754F59] disabled:cursor-not-allowed disabled:opacity-65 whitespace-nowrap shrink-0"
                >
                  {isGenerating ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Wand2 className="h-4 w-4" aria-hidden="true" />
                      Generate Layers
                    </>
                  )}
                </button>
              </div>

              {generationError && (
                <div
                  role="alert"
                  className="mt-3 rounded-sm border border-[#C58F91] bg-white px-3.5 py-2.5 text-xs leading-relaxed text-[#9B3B48]"
                >
                  {generationError}
                </div>
              )}

              {generationNote && (
                <div
                  role="status"
                  className="mt-3 rounded-sm border border-[#E6DBD2] bg-white px-3.5 py-2.5 text-xs leading-relaxed text-[#292526]"
                >
                  {generationNote}
                </div>
              )}
            </form>
          </div>

          {/* Right: Interactive Inspector (Layers, Text Copy, Palette Colours) */}
          <div className="flex flex-col rounded-sm border border-[#E6DBD2] bg-[#F7F1EA]/40 lg:col-span-5">
            <div
              role="tablist"
              aria-label="SVG editor controls"
              className="grid grid-cols-3 border-b border-[#E6DBD2] bg-white"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "layers"}
                onClick={() => setActiveTab("layers")}
                className={`flex min-h-[46px] items-center justify-center gap-1.5 border-b-2 px-3 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] transition-colors ${
                  activeTab === "layers"
                    ? "border-[#8B626C] text-[#8B626C]"
                    : "border-transparent text-[#5C5456] hover:text-[#292526]"
                }`}
              >
                <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                Layers ({layers.length})
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "text"}
                onClick={() => setActiveTab("text")}
                className={`flex min-h-[46px] items-center justify-center gap-1.5 border-b-2 px-3 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] transition-colors ${
                  activeTab === "text"
                    ? "border-[#8B626C] text-[#8B626C]"
                    : "border-transparent text-[#5C5456] hover:text-[#292526]"
                }`}
              >
                <TypeIcon className="h-3.5 w-3.5" aria-hidden="true" />
                Text ({textNodes.length})
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "colors"}
                onClick={() => setActiveTab("colors")}
                className={`flex min-h-[46px] items-center justify-center gap-1.5 border-b-2 px-3 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] transition-colors ${
                  activeTab === "colors"
                    ? "border-[#8B626C] text-[#8B626C]"
                    : "border-transparent text-[#5C5456] hover:text-[#292526]"
                }`}
              >
                <Palette className="h-3.5 w-3.5" aria-hidden="true" />
                Colours ({colors.length})
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5">
              {/* TAB 1: LAYERS */}
              {activeTab === "layers" && (
                <div className="space-y-3">
                  <p className="text-xs leading-relaxed text-[#5C5456]">
                    Toggle visibility or reorder <code className="text-[#8B626C]">&lt;g&gt;</code>{" "}
                    layers from back (top of list) to front (bottom of list).
                  </p>

                  {layers.length === 0 ? (
                    <p className="rounded-sm border border-[#E6DBD2] bg-white p-4 text-xs text-[#5C5456]">
                      No top-level SVG groups detected in this graphic.
                    </p>
                  ) : (
                    <ul className="space-y-2" data-testid="layer-list">
                      {layers.map((layer) => (
                        <li
                          key={`${layer.id}-${layer.index}`}
                          className="flex items-center justify-between gap-2 rounded-sm border border-[#E6DBD2] bg-white px-3.5 py-2.5"
                        >
                          <div className="min-w-0">
                            <p
                              className={`truncate text-sm font-medium ${
                                layer.visible ? "text-[#292526]" : "text-[#5C5456] line-through"
                              }`}
                            >
                              {layer.name}
                            </p>
                            <p className="text-[11px] text-[#5C5456] tabular-nums">
                              Layer {layer.index + 1} · {layer.visible ? "Visible" : "Hidden"}
                            </p>
                          </div>

                          <div className="flex items-center gap-1 shrink-0">
                            <button
                              type="button"
                              onClick={() => handleMoveLayer(layer.index, "up")}
                              disabled={layer.index === 0}
                              aria-label={`Move ${layer.name} backward`}
                              className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-[#E6DBD2] text-[#292526] hover:bg-[#F7F1EA] disabled:opacity-35"
                            >
                              <ArrowUp className="h-4 w-4" aria-hidden="true" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleMoveLayer(layer.index, "down")}
                              disabled={layer.index === layers.length - 1}
                              aria-label={`Move ${layer.name} forward`}
                              className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-[#E6DBD2] text-[#292526] hover:bg-[#F7F1EA] disabled:opacity-35"
                            >
                              <ArrowDown className="h-4 w-4" aria-hidden="true" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleToggleLayer(layer.index)}
                              aria-label={
                                layer.visible ? `Hide ${layer.name}` : `Show ${layer.name}`
                              }
                              className={`inline-flex h-9 w-9 items-center justify-center rounded-sm border transition-colors ${
                                layer.visible
                                  ? "border-[#C58F91] bg-[#F0DEDE]/45 text-[#8B626C]"
                                  : "border-[#E6DBD2] bg-white text-[#5C5456]"
                              }`}
                            >
                              {layer.visible ? (
                                <Eye className="h-4 w-4" aria-hidden="true" />
                              ) : (
                                <EyeOff className="h-4 w-4" aria-hidden="true" />
                              )}
                            </button>
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}

              {/* TAB 2: TEXT COPY */}
              {activeTab === "text" && (
                <div className="space-y-3">
                  <p className="text-xs leading-relaxed text-[#5C5456]">
                    Edit any <code className="text-[#8B626C]">&lt;text&gt;</code> element directly
                    to customise studio titles, sample prices or seasonal messages.
                  </p>
                  {textNodes.length === 0 ? (
                    <p className="rounded-sm border border-[#E6DBD2] bg-white p-4 text-xs text-[#5C5456]">
                      No editable SVG text nodes found in this graphic.
                    </p>
                  ) : (
                    <div className="space-y-3">
                      {textNodes.map((node) => (
                        <div key={node.index}>
                          <label
                            htmlFor={`svg-text-edit-${node.index}`}
                            className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#8B626C]"
                          >
                            Text Line {node.index + 1}
                          </label>
                          <input
                            id={`svg-text-edit-${node.index}`}
                            type="text"
                            value={node.content}
                            onChange={(e) => handleUpdateText(node.index, e.target.value)}
                            className="mt-1 block min-h-[40px] w-full rounded-sm border border-[#E6DBD2] bg-white px-3 py-2 text-sm text-[#292526] focus:border-[#8B626C]"
                          />
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* TAB 3: COLOURS */}
              {activeTab === "colors" && (
                <div className="space-y-4">
                  <p className="text-xs leading-relaxed text-[#5C5456]">
                    Pick a replacement colour for any fill or stroke detected in the artwork, or
                    apply a Glow &amp; Grace brand swatch.
                  </p>

                  <div className="space-y-2.5">
                    {colors.map((swatch) => (
                      <div
                        key={swatch.hex}
                        className="flex flex-col gap-2 rounded-sm border border-[#E6DBD2] bg-white p-3"
                      >
                        <div className="flex items-center justify-between gap-3">
                          <div className="flex items-center gap-2.5">
                            <span
                              className="h-6 w-6 rounded-sm border border-[#E6DBD2]"
                              style={{ backgroundColor: swatch.hex }}
                              aria-hidden="true"
                            />
                            <span className="font-mono text-xs font-medium text-[#292526]">
                              {swatch.hex}
                            </span>
                            <span className="text-[11px] text-[#5C5456] tabular-nums">
                              ({swatch.count} uses)
                            </span>
                          </div>
                          <label className="flex items-center gap-1.5 text-xs text-[#8B626C]">
                            <span>Pick</span>
                            <input
                              type="color"
                              value={swatch.hex}
                              aria-label={`Replace colour ${swatch.hex}`}
                              onChange={(e) => handleReplaceColor(swatch.hex, e.target.value)}
                              className="h-7 w-9 cursor-pointer rounded-sm border border-[#E6DBD2] bg-transparent"
                            />
                          </label>
                        </div>

                        <div className="flex flex-wrap items-center gap-1.5">
                          {BRAND_SWATCHES.map((brand) => (
                            <button
                              key={`${swatch.hex}-${brand.hex}`}
                              type="button"
                              onClick={() => handleReplaceColor(swatch.hex, brand.hex)}
                              title={`Change ${swatch.hex} to ${brand.name}`}
                              aria-label={`Change ${swatch.hex} to ${brand.name}`}
                              className="h-6 w-6 rounded-sm border border-[#E6DBD2] transition-transform hover:scale-110"
                              style={{ backgroundColor: brand.hex }}
                            />
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
