// Example PixiJS + GSAP scene module.
// Integrate this into a client-side React component or render it as a separate scene segment.
import { Application, Container, Graphics } from "pixi.js";
import { gsap } from "gsap";

export async function createPixiScene(canvas: HTMLCanvasElement) {
  const app = new Application();
  await app.init({ canvas, width: 1920, height: 1080, background: "#111827", antialias: true });

  const world = new Container();
  app.stage.addChild(world);

  const ground = new Graphics().rect(0, 820, 1920, 260).fill(0x263449);
  world.addChild(ground);

  const moon = new Graphics().circle(1550, 190, 70).fill(0xdbeafe);
  world.addChild(moon);

  const timeline = gsap.timeline({ repeat: -1, yoyo: true });
  timeline.to(world, { x: -80, duration: 6, ease: "sine.inOut" });

  return () => {
    timeline.kill();
    app.destroy(true);
  };
}
