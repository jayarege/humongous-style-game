// Used only by the Claude artifact build (vite --mode artifact): Phaser loads from cdnjs as a global instead of
// being bundled, because an artifact may only load scripts from a short list of CDNs.
const Phaser = (window as unknown as { Phaser: typeof import("phaser") }).Phaser;
export default Phaser;
