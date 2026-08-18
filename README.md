This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

---

## Katten i Umeå — a 3D cat game

A browser game living at **[/katt](http://localhost:3000/katt)**. You are a white
cat on a January night in Umeå: find thirty herring, rescue twelve small
monkeys, discover nine landmarks, climb Sara Kulturhus, and startle as many
pigeons as possible.

Each monkey you find decides you are its cat and joins a little parade that
follows your exact path for the rest of the night — round corners, over the
bridges, up onto the roofs.

Nothing is downloaded at runtime — the city, the cat, every texture and every
sound is generated procedurally in the browser with three.js, canvas 2D and the
Web Audio API. No 3D models, no image files, no audio files.

### Controls

| Key | |
| --- | --- |
| `W A S D` / arrows | run |
| Mouse | look (click to capture the pointer) |
| `Shift` | sprint (costs stamina) |
| `Space` | jump; press again mid-air for a second jump; hold while falling to glide |
| `Space` held against a wall | climb it — facades, birch trunks, lamp posts |
| `C` | crouch |
| `E` | meow (scares birds within 14 m) |
| `Esc` | pause |

Touch devices get a virtual stick on the left half of the screen, drag-to-look on
the right, and on-screen buttons.

### What is in the city

Rådhustorget with its winter market, Rådhuset and its clock tower, Väven on the
quay, Sara Kulturhus (20 storeys of timber — there is a herring on the roof),
Umeå stads kyrka, Norrlandsoperan, the university campus with a frozen
Universitetsdammen and Bildmuseet, Kyrkbron and Tegsbron over Umeälven, Teg on
the south bank, and about a thousand birches, because Umeå is Björkarnas stad.

Umeälven is frozen at the edges with an open channel mid-stream. Cats do not
enjoy the open channel.

The twelve monkeys are hand-placed: the market square, the Rådhuset tower
gallery, the roofs of Väven and Norrlandsoperan, the church tower, both bridges,
Bildmuseet, out on the frozen pond, the far end of the birch alley, a garden in
Teg, and the very top of Sara Kulturhus.

### Source layout

```
src/game/
  engine.ts     renderer, lights, post-processing, the game loop
  city.ts       procedural Umeå: blocks, landmarks, bridges, props, colliders
  cat.ts        the cat rig — jointed legs, nine-bone tail, ears, blinking
  player.ts     movement, AABB collision, climbing, third-person camera
  sky.ts        sky dome, stars, aurora shader, snowfall
  pickups.ts    herring, saucers of cream, scareable birds
  monkeys.ts    the twelve monkeys and the parade that follows the cat
  textures.ts   every texture, drawn into a canvas at load time
  audio.ts      synthesised meow, purr, footfalls, splash
  input.ts      keyboard, pointer lock, touch
src/components/game/   React shell, HUD, minimap
src/app/katt/          the page
```

### Performance

Two modes are offered on the title screen: *Vackert* (bloom, soft shadows,
higher pixel ratio) and *Snabbt*. The renderer also drops its own pixel ratio if
the frame rate sags. Static geometry is merged into a handful of draw calls and
the birches are instanced.
