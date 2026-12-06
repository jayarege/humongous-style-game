// Written by tools/object-faces.mjs. Do not edit by hand.
// Talking props with an eyes-closed frame (art/props/<id>_blink.png), and those with a half-closed one too.
export const PROP_BLINKS: readonly string[] = ["vending_oracle","mug","cabinet","exhibit_a"];
export const PROP_BLINK_HALF: readonly string[] = ["vending_oracle","mug","cabinet","exhibit_a"];
// Faces painted into a background: eye patches laid over it at (x, y) in game pixels, top-left, at this scale.
export const DOOR_BLINKS: Readonly<Record<string, { x: number; y: number; scale: number; half: boolean; w: number; h: number }>> = {"guided":{"x":336.67,"y":183.33,"scale":0.66667,"half":true,"w":291,"h":146},"open":{"x":810,"y":313.33,"scale":0.66667,"half":true,"w":171,"h":126}};
