import Phaser from "phaser";
import { isTalking } from "../dialogue/talk";
import { BLINK_FRAMES, BLINK_HALF_FRAMES } from "./blinkFrames.generated";
import { DOOR_BLINKS, PROP_BLINK_HALF, PROP_BLINKS } from "./objectBlinks.generated";
import { rand } from "./rng";

/**
 * Idle life for characters standing in a room: a slow breath (a few pixels up and down), a faint sway from the
 * feet, and, for characters with an eyes-closed frame, a blink every few seconds. With a half-closed frame too, the
 * blink eases through it (open, half, closed, half, open) instead of snapping shut.
 *
 * Talking animates scale and texture (dialogue/talk.ts), so idle life only touches position and angle, and only
 * blinks while nobody is talking and the character shows its closed-mouth frame. Each character gets its own
 * timing so a room never breathes in unison.
 */
export function bringToLife(scene: Phaser.Scene, img: Phaser.GameObjects.Image, charId?: string): void {
    breatheAndSway(scene, img);

    if (!charId || !BLINK_FRAMES.includes(charId)) return;
    const half = `char_${charId}_blink_half`;
    addBlink(scene, img, `char_${charId}_closed`, `char_${charId}_blink`, BLINK_HALF_FRAMES.includes(charId) ? half : undefined);
}

/**
 * Idle life for a talking object (vending machine, mug, cabinet, Exhibit A): it blinks like a character, between
 * its still frame and its blink frames, and breathes and sways unless it already has its own motion.
 */
export function bringPropToLife(scene: Phaser.Scene, img: Phaser.GameObjects.Image, propId: string, { move = true } = {}): void {
    if (move) breatheAndSway(scene, img);
    if (!PROP_BLINKS.includes(propId)) return;
    const half = `talk_${propId}_blink_half`;
    addBlink(scene, img, `talk_${propId}_still`, `talk_${propId}_blink`, PROP_BLINK_HALF.includes(propId) ? half : undefined);
}

/**
 * Blinking for faces painted into a background (the two doors): an eyes-closing patch is laid over the painting
 * for the length of a blink. Returns the patch so the caller can hide it with the room.
 */
export function blinkPainted(scene: Phaser.Scene, doorId: string): Phaser.GameObjects.Image | undefined {
    const d = DOOR_BLINKS[doorId];
    const shut = `door_${doorId}_blink`;
    if (!d || !scene.textures.exists(shut)) return undefined;
    const half = `door_${doorId}_blink_half`;
    const patch = scene.add.image(d.x, d.y, shut).setOrigin(0, 0).setScale(d.scale).setDepth(1).setVisible(false);
    const hasHalf = d.half && scene.textures.exists(half);
    const step = (key: string | null): void => {
        if (key) patch.setTexture(key).setVisible(true);
        else patch.setVisible(false);
    };
    const play = (steps: [string | null, number][], done?: () => void): void => {
        const [s, ...rest] = steps;
        if (!s || !patch.active) return done?.();
        step(s[0]);
        scene.time.delayedCall(s[1], () => play(rest, done));
    };
    loopBlinks(scene, () => patch.active, () => !patch.visible, (twice) =>
        play(blinkSteps(hasHalf ? half : undefined, shut, null), twice ? () => scene.time.delayedCall(140, () => patch.active && play(blinkSteps(hasHalf ? half : undefined, shut, null))) : undefined),
    );
    return patch;
}

function breatheAndSway(scene: Phaser.Scene, img: Phaser.GameObjects.Image): void {
    const baseY = img.y;
    scene.tweens.add({
        targets: img,
        y: baseY - 3,
        duration: 1500 + rand() * 700,
        delay: rand() * 900,
        yoyo: true,
        repeat: -1,
        ease: "Sine.easeInOut",
    });
    img.setAngle(-0.5);
    scene.tweens.add({
        targets: img,
        angle: 0.5,
        duration: 2600 + rand() * 1200,
        delay: rand() * 1200,
        yoyo: true,
        repeat: -1,
        ease: "Sine.easeInOut",
    });
}

/** One blink as [texture, ms] steps ending back on `open`: open, half, closed, half, open (or open, closed, open). */
function blinkSteps<T extends string | null>(half: string | undefined, shut: string, open: T): [string | T, number][] {
    return half
        ? [
              [half, 45],
              [shut, 70 + rand() * 40],
              [half, 45],
              [open, 0],
          ]
        : [
              [shut, 110 + rand() * 50],
              [open, 0],
          ];
}

/** Calls `blink` every few seconds while `alive()`, when `ready()`; now and then asks for a quick double blink. */
function loopBlinks(scene: Phaser.Scene, alive: () => boolean, ready: () => boolean, blink: (twice: boolean) => void): void {
    const tick = (): void => {
        if (!alive()) return;
        if (ready()) blink(rand() < 0.15);
        scene.time.delayedCall(2200 + rand() * 3800, tick);
    };
    scene.time.delayedCall(800 + rand() * 2500, tick);
}

/** Blinking by swapping an image's texture between `open` and the blink frames, never while it's talking. */
function addBlink(scene: Phaser.Scene, img: Phaser.GameObjects.Image, open: string, shut: string, halfKey?: string): void {
    if (!scene.textures.exists(shut)) return;
    const half = halfKey && scene.textures.exists(halfKey) ? halfKey : undefined;
    const blinkFrames = new Set([shut, half]);

    /** Plays one blink; stops early if the image starts talking. */
    const play = (steps: [string, number][], done?: () => void): void => {
        const [step, ...rest] = steps;
        if (!step || !img.active) return done?.();
        // Talking swaps in mouth frames; never fight it.
        if (isTalking(scene) && !blinkFrames.has(img.texture.key)) return done?.();
        img.setTexture(step[0]);
        scene.time.delayedCall(step[1], () => play(rest, done));
    };
    const ready = (): boolean => img.active && !isTalking(scene) && img.texture.key === open;
    loopBlinks(scene, () => img.active, ready, (twice) =>
        play(blinkSteps(half, shut, open), twice ? () => scene.time.delayedCall(140, () => ready() && play(blinkSteps(half, shut, open))) : undefined),
    );
}
