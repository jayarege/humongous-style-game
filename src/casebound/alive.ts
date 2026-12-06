import Phaser from "phaser";
import { isTalking } from "../dialogue/talk";
import { BLINK_FRAMES } from "./blinkFrames.generated";
import { rand } from "./rng";

/**
 * Idle life for characters standing in a room: a slow breath (a few pixels up and down), a faint sway from the
 * feet, and, for characters with an eyes-closed frame, a blink every few seconds.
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
    if (!scene.textures.exists(shut)) return;
    const blink = (): void => {
        if (!img.active) return;
        if (!isTalking(scene) && img.texture.key === open) {
            img.setTexture(shut);
            scene.time.delayedCall(110 + rand() * 50, () => {
                if (img.active && img.texture.key === shut) img.setTexture(open);
            });
            // Now and then, a quick double blink.
            if (rand() < 0.15) {
                scene.time.delayedCall(260, () => {
                    if (img.active && img.texture.key === open && !isTalking(scene)) {
                        img.setTexture(shut);
                        scene.time.delayedCall(110, () => img.active && img.texture.key === shut && img.setTexture(open));
                    }
                });
            }
        }
        scene.time.delayedCall(2200 + rand() * 3800, blink);
    };
    scene.time.delayedCall(800 + rand() * 2500, blink);
}
