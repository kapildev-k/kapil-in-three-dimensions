import type { ArchitectureNode, CaseStudy } from "@/content/case-studies";

export const architectureLayers = ["Source", "Process", "Security", "Storage", "Output"] as const;
export type ArchitectureLayer = (typeof architectureLayers)[number];

const layerX: Record<ArchitectureLayer, number> = {
  Source: -4.8,
  Process: -2.4,
  Security: 0,
  Storage: 2.4,
  Output: 4.8,
};

export type LayeredNode = ArchitectureNode & {
  layer: ArchitectureLayer;
  position: readonly [number, number, number];
};

export function getLayeredArchitecture(study: CaseStudy): LayeredNode[] {
  return study.architectureNodes.map((node) => {
    const layer = layerForNode(node);
    const siblings = study.architectureNodes.filter(
      (candidate) => layerForNode(candidate) === layer,
    );
    const index = siblings.findIndex((candidate) => candidate.id === node.id);
    const y = (index - (siblings.length - 1) / 2) * 1.25;
    return { ...node, layer, position: [layerX[layer], y, 0] };
  });
}

function layerForNode(node: ArchitectureNode): ArchitectureLayer {
  if (node.type === "external" || node.type === "source") return "Source";
  if (node.type === "process") return "Process";
  if (node.type === "security") return "Security";
  if (node.type === "storage") return "Storage";
  return "Output";
}
