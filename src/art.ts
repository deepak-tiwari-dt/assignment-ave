// Draw the scene at half resolution for crisp pixel steps.
export function landscape(canvas: HTMLCanvasElement | null, night: boolean) {
  const ctx = canvas?.getContext("2d");
  if (!ctx) return;
  let seed = 71;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const box = (
    x: number,
    y: number,
    w: number,
    h: number,
    color: string | CanvasGradient,
  ) => {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, w, h);
  };
  const sky = ctx.createLinearGradient(0, 0, 0, 70);
  (night
    ? ["#151347", "#49398d", "#a77bda"]
    : ["#8778ea", "#f2a5cd", "#ffcf93"]
  ).forEach((c, i) => sky.addColorStop(i / 2, c));
  box(0, 0, 222, 88, sky);
  for (let i = 0; i < 70; i++) {
    let x = Math.floor(random() * 222),
      y = Math.floor(random() * 42);
    box(x, y, 1, 1, "#fff9");
    if (i % 10 === 0) {
      box(x - 1, y, 3, 1, "white");
      box(x, y - 1, 1, 3, "white");
    }
  }
  for (let y = -13; y <= 13; y++) {
    let r = Math.round(Math.sqrt(182 - y * y));
    box(111 - r, 36 + y, 2 * r + 1, 1, night ? "#f1ebff" : "#fff5c2");
  }
  for (let i = 0; i < 32; i++)
    box(
      Math.floor(random() * 222),
      29 + Math.floor(random() * 27),
      4 + Math.floor(random() * 26),
      1,
      night ? "#ac94ed66" : "#ffe3be99",
    );
  const colors = night
    ? ["#544496", "#372d74", "#251e53", "#141333"]
    : ["#be81bf", "#8860ad", "#544288", "#302658"];
  colors.forEach((color, i) => {
    for (let x = 0; x < 222; x++) {
      let y = Math.floor(
        27 +
          12 * i +
          (1 - Math.abs(x - 111) / 111) * 32 +
          6 * Math.sin(x * 0.09 + i * 5) +
          3 * Math.sin(x * 0.22 + i) +
          random() * 2,
      );
      box(x, y, 1, 88, color);
      if (i >= 2 && random() < 0.19) {
        let h = Math.floor(
          ((5 + random() * 21) * (i - 1) * Math.abs(x - 111)) / 111,
        );
        for (let j = 0; j < h; j++) {
          let r = Math.floor(j * 0.23 * (1 - (j % 5) * 0.09));
          box(x - r, y - h + j, 2 * r + 1, 1, color);
        }
      }
    }
  });
}
export function portrait(canvas: HTMLCanvasElement | null) {
  const pen = canvas?.getContext("2d");
  if (!pen) return;
  // Pixel sprite palette and rows
  const palette: Record<string, string> = {
    k: "#211b34",
    h: "#413052",
    l: "#654563",
    s: "#ffbd88",
    b: "#d88062",
    w: "#fff1d9",
    p: "#7652db",
    v: "#ac8aff",
    d: "#492d99",
  };
  const sprite = [
    "        kkkkkk",
    "     kkkhhhhhhkk",
    "   kkhhllhhhhhkhkk",
    "  khhllhhhhhhhhhhhk",
    "  khlhhhhhhhhhhhhhhkk",
    " khhhhhhhkhhhhhhhhhhk",
    "  khhhhhkkhhkhhhhhhk",
    " khhhhkkshhksskkhhhhk",
    " khhkkssskkssssskhhhk",
    " khhksssssssssssskhhk",
    "  khkskkksssskkkskhk",
    "  khsssssssssssssskk",
    "  kkkkkkkksskkkkkkkk",
    " kskwssssksskwssssksk",
    " kbksskkkskkksskkksbk",
    " ksksskksksskskkskssk",
    "  kbkkkkksssskkkkkbk",
    "   kbsssssbbsssssbk",
    "   kkbssssssssssbkk",
    "    kkbssskkkssbkk",
    "   kppkbssssssbkppk",
    "  kvppkkbbbbbbkkppvk",
    "  kvpppkkbbbbkkpppvk",
    " kppvpppkkkkkkpppvppk",
    "kppppvpppddddpppvppppk",
    "kppdppppwwppwwppppdppk",
    "kppdppppwwppwwppppdppk",
    "kppdppppwwppwwppppdppk",
  ];
  sprite.forEach((row, y) =>
    [...row].forEach((c, x) => {
      if (palette[c]) {
        pen.fillStyle = palette[c];
        pen.fillRect(5 + x, 4 + y, 1, 1);
      }
    }),
  );
}
