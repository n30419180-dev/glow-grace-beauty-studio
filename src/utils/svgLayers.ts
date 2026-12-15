export interface SvgLayerItem {
  id: string;
  name: string;
  visible: boolean;
  index: number;
}

export interface SvgTextItem {
  index: number;
  content: string;
  fill: string;
}

export interface SvgColorSwatch {
  hex: string;
  count: number;
}

const HEX_COLOR_REGEX = /#(?:[0-9a-fA-F]{6}|[0-9a-fA-F]{3})\b/g;

export function normalizeHex(hex: string): string {
  const trimmed = hex.trim().toUpperCase();
  if (/^#[0-9A-F]{3}$/.test(trimmed)) {
    return (
      "#" +
      trimmed[1] +
      trimmed[1] +
      trimmed[2] +
      trimmed[2] +
      trimmed[3] +
      trimmed[3]
    );
  }
  return trimmed;
}

/**
 * Extracts top-level `<g>` tags from an SVG string (pure string parser for Node & browser).
 */
export function extractTopLevelGroups(svg: string): {
  header: string;
  groups: Array<{ id: string; name: string; visible: boolean; raw: string }>;
  footer: string;
} {
  const openSvgMatch = svg.match(/<svg\b[^>]*>/i);
  const closeSvgIndex = svg.lastIndexOf("</svg>");
  if (!openSvgMatch || closeSvgIndex === -1) {
    return { header: svg, groups: [], footer: "" };
  }

  const startIdx = (openSvgMatch.index ?? 0) + openSvgMatch[0].length;
  const header = svg.slice(0, startIdx);
  const inner = svg.slice(startIdx, closeSvgIndex);
  const footer = svg.slice(closeSvgIndex);

  const groups: Array<{ id: string; name: string; visible: boolean; raw: string }> = [];
  const tokenRegex = /<\/?g\b[^>]*>/gi;

  let depth = 0;
  let groupStart = -1;
  let match: RegExpExecArray | null;
  let groupCounter = 0;

  while ((match = tokenRegex.exec(inner)) !== null) {
    const token = match[0];
    const isClosing = token.startsWith("</");
    const isSelfClosing = token.endsWith("/>");

    if (!isClosing && !isSelfClosing) {
      if (depth === 0) {
        groupStart = match.index;
      }
      depth += 1;
    } else if (isSelfClosing) {
      if (depth === 0) {
        groupCounter += 1;
        groups.push(parseGroupMetadata(token, groupCounter));
      }
    } else {
      depth -= 1;
      if (depth === 0 && groupStart !== -1) {
        groupCounter += 1;
        const raw = inner.slice(groupStart, match.index + token.length);
        groups.push(parseGroupMetadata(raw, groupCounter));
        groupStart = -1;
      }
    }
  }

  return { header, groups, footer };
}

function parseGroupMetadata(raw: string, counter: number) {
  const openTagMatch = raw.match(/^<g\b[^>]*>/i);
  const openTag = openTagMatch ? openTagMatch[0] : "";
  const idMatch = openTag.match(/\bid="([^"]+)"/i);
  const labelMatch = openTag.match(/\bdata-layer-name="([^"]+)"/i);
  const displayNone = /\bdisplay\s*=\s*"none"/i.test(openTag) || /display\s*:\s*none/i.test(openTag);
  const id = idMatch ? idMatch[1] : `layer-${counter}`;
  const rawName = labelMatch
    ? labelMatch[1]
    : id
        .replace(/^layer[-_]?/i, "")
        .replace(/[-_]+/g, " ")
        .replace(/\b\w/g, (ch) => ch.toUpperCase());

  return {
    id,
    name: rawName || `Layer ${counter}`,
    visible: !displayNone,
    raw,
  };
}

export function listSvgLayers(svg: string): SvgLayerItem[] {
  const { groups } = extractTopLevelGroups(svg);
  return groups.map((g, index) => ({
    id: g.id,
    name: g.name,
    visible: g.visible,
    index,
  }));
}

export function toggleSvgLayerVisibility(svg: string, layerIndex: number): string {
  const { header, groups, footer } = extractTopLevelGroups(svg);
  if (layerIndex < 0 || layerIndex >= groups.length) return svg;

  const updated = groups.map((g, idx) => {
    if (idx !== layerIndex) return g.raw;
    const openTagMatch = g.raw.match(/^<g\b[^>]*>/i);
    if (!openTagMatch) return g.raw;
    const openTag = openTagMatch[0];
    const rest = g.raw.slice(openTag.length);

    let nextOpenTag: string;
    if (g.visible) {
      if (/\bdisplay="[^"]*"/i.test(openTag)) {
        nextOpenTag = openTag.replace(/\bdisplay="[^"]*"/i, 'display="none"');
      } else {
        nextOpenTag = openTag.replace(/>$/, ' display="none">');
      }
    } else {
      nextOpenTag = openTag
        .replace(/\s*\bdisplay="none"/gi, "")
        .replace(/display\s*:\s*none\s*;?/gi, "");
    }
    return nextOpenTag + rest;
  });

  return `${header}\n  ${updated.join("\n  ")}\n${footer}`;
}

export function reorderSvgLayer(
  svg: string,
  fromIndex: number,
  direction: "up" | "down"
): string {
  const { header, groups, footer } = extractTopLevelGroups(svg);
  const toIndex = direction === "up" ? fromIndex - 1 : fromIndex + 1;
  if (
    fromIndex < 0 ||
    fromIndex >= groups.length ||
    toIndex < 0 ||
    toIndex >= groups.length
  ) {
    return svg;
  }

  const reordered = [...groups];
  const [moved] = reordered.splice(fromIndex, 1);
  reordered.splice(toIndex, 0, moved);

  return `${header}\n  ${reordered.map((g) => g.raw).join("\n  ")}\n${footer}`;
}

export function extractSvgTextNodes(svg: string): SvgTextItem[] {
  const textRegex = /<text\b([^>]*)>([\s\S]*?)<\/text>/gi;
  const items: SvgTextItem[] = [];
  let match: RegExpExecArray | null;
  let index = 0;

  while ((match = textRegex.exec(svg)) !== null) {
    const attrs = match[1] ?? "";
    const inner = (match[2] ?? "").replace(/<[^>]+>/g, "");
    const decoded = inner
      .replace(/&amp;/g, "&")
      .replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">")
      .replace(/&quot;/g, '"');
    const fillMatch = attrs.match(/\bfill="([^"]+)"/i);
    items.push({
      index,
      content: decoded,
      fill: fillMatch ? normalizeHex(fillMatch[1]) : "#292526",
    });
    index += 1;
  }

  return items;
}

function escapeXmlText(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

export function updateSvgTextNode(svg: string, targetIndex: number, newText: string): string {
  const textRegex = /<text\b([^>]*)>([\s\S]*?)<\/text>/gi;
  let currentIndex = 0;
  return svg.replace(textRegex, (fullMatch, attrs: string) => {
    const idx = currentIndex;
    currentIndex += 1;
    if (idx !== targetIndex) return fullMatch;
    return `<text${attrs}>${escapeXmlText(newText)}</text>`;
  });
}

export function extractSvgColors(svg: string): SvgColorSwatch[] {
  const counts = new Map<string, number>();
  const matches = svg.match(HEX_COLOR_REGEX) ?? [];
  for (const m of matches) {
    const normalized = normalizeHex(m);
    counts.set(normalized, (counts.get(normalized) ?? 0) + 1);
  }
  return Array.from(counts.entries())
    .map(([hex, count]) => ({ hex, count }))
    .sort((a, b) => b.count - a.count);
}

export function replaceSvgColor(svg: string, fromHex: string, toHex: string): string {
  const source = normalizeHex(fromHex);
  const target = normalizeHex(toHex);
  if (source === target) return svg;

  return svg.replace(HEX_COLOR_REGEX, (match) => {
    return normalizeHex(match) === source ? target : match;
  });
}
