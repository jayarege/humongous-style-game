import Phaser from "phaser";
import { isTalking } from "../dialogue/talk";
import { BLINK_FRAMES, BLINK_HALF_FRAMES } from "./blinkFrames.generated";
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

    if (!charId || !BLINK_FRAMES.includes(charId)) return;
    const open = `char_${charId}_closed`;
    const shut = `char_${charId}_blink`;
    const half = `char_${charId}_blink_half`;
    if (!scene.textures.exists(shut)) return;
    const hasHalf = BLINK_HALF_FRAMES.includes(charId) && scene.textures.exists(half);
    const blinkFrames = new Set([shut, half]);

    /** Plays one blink as a list of [texture, milliseconds]; stops early if the character starts talking. */
    const play = (steps: [string, number][], done?: () => void): void => {
        const [step, ...rest] = steps;
        if (!step || !img.active) return done?.();
        // Talking swaps in mouth frames; never fight it.
        if (isTalking(scene) && !blinkFrames.has(img.texture.key)) return done?.();
        img.setTexture(step[0]);
        scene.time.delayedCall(step[1], () => play(rest, done));
    };
    const sequence = (): [string, number][] =>
        hasHalf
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

    const blink = (): void => {
        if (!img.active) return;
        if (!isTalking(scene) && img.texture.key === open) {
            // Now and then, a quick double blink.
            const twice = rand() < 0.15;
            play(sequence(), () => {
                if (twice) scene.time.delayedCall(140, () => img.active && img.texture.key === open && !isTalking(scene) && play(sequence()));
            });
        }
        scene.time.delayedCall(2200 + rand() * 3800, blink);
    };
    scene.time.delayedCall(800 + rand() * 2500, blink);
}
