export function blogCover(title: string): string {
  // 同じタイトルからは毎回同じ数値を作る
  let seed = 0;
  for (const char of title) {
    seed = (Math.imul(seed, 31) + char.charCodeAt(0)) >>> 0;
  }

  const hue = seed % 360;
  const bars: string[] = [];

  for (let i = 0; i < 40; i++) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;

    const height = 24 + (seed % 230);
    const x = 126 + i * 19;
    const y = (500 - height) / 2;

    bars.push(
      `<rect x="${x}" y="${y}" width="7" height="${height}" rx="3.5" />`
    );
  }

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 500">
      <rect width="1000" height="500" fill="hsl(${hue}, 45%, 18%)" />
      <g fill="hsl(${(hue + 45) % 360}, 85%, 75%)">
        ${bars.join('')}
      </g>
    </svg>
  `;

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}