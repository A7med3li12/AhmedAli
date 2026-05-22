type VisualMode = 'project' | 'gallery'

type VisualConfig = {
  seed: number
  width: number
  height: number
  mode: VisualMode
  title: string
}

function createRng(seed: number) {
  let value = seed % 2147483647
  if (value <= 0) value += 2147483646

  return () => {
    value = (value * 48271) % 2147483647
    return (value - 1) / 2147483646
  }
}

function drawNoise(ctx: CanvasRenderingContext2D, width: number, height: number, alpha = 0.06) {
  const imageData = ctx.createImageData(width, height)
  for (let i = 0; i < imageData.data.length; i += 4) {
    const v = Math.random() * 255
    imageData.data[i] = v
    imageData.data[i + 1] = v
    imageData.data[i + 2] = v
    imageData.data[i + 3] = Math.floor(alpha * 255)
  }
  ctx.putImageData(imageData, 0, 0)
}

function drawGrids(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  color: string,
  density = 32,
) {
  ctx.save()
  ctx.strokeStyle = color
  ctx.lineWidth = 1
  ctx.globalAlpha = 0.18
  for (let x = 0; x <= width; x += density) {
    ctx.beginPath()
    ctx.moveTo(x, 0)
    ctx.lineTo(x, height)
    ctx.stroke()
  }
  for (let y = 0; y <= height; y += density) {
    ctx.beginPath()
    ctx.moveTo(0, y)
    ctx.lineTo(width, y)
    ctx.stroke()
  }
  ctx.restore()
}

function drawBlueprintShapes(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  rng: () => number,
  mode: VisualMode,
) {
  const count = mode === 'project' ? 14 : 18
  ctx.save()
  ctx.globalAlpha = 0.55

  for (let i = 0; i < count; i += 1) {
    const x = rng() * width
    const y = rng() * height
    const w = 50 + rng() * (mode === 'project' ? 220 : 180)
    const h = 20 + rng() * 120
    const radius = 4 + rng() * 8
    const hue = rng() > 0.5 ? '30,102,255' : rng() > 0.5 ? '240,52,52' : '215,160,68'

    ctx.fillStyle = `rgba(${hue},${0.14 + rng() * 0.2})`
    ctx.strokeStyle = `rgba(${hue},${0.44 + rng() * 0.2})`
    ctx.lineWidth = 1 + rng() * 2

    ctx.beginPath()
    ctx.moveTo(x + radius, y)
    ctx.lineTo(x + w - radius, y)
    ctx.quadraticCurveTo(x + w, y, x + w, y + radius)
    ctx.lineTo(x + w, y + h - radius)
    ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h)
    ctx.lineTo(x + radius, y + h)
    ctx.quadraticCurveTo(x, y + h, x, y + h - radius)
    ctx.lineTo(x, y + radius)
    ctx.quadraticCurveTo(x, y, x + radius, y)
    ctx.closePath()
    ctx.fill()
    ctx.stroke()
  }
  ctx.restore()
}

function drawSignals(ctx: CanvasRenderingContext2D, width: number, height: number, rng: () => number) {
  ctx.save()
  for (let i = 0; i < 4; i += 1) {
    const y = height * (0.2 + i * 0.16 + rng() * 0.06)
    const startX = -40
    const endX = width + 40
    const cps = [
      width * 0.2 + rng() * 80,
      y - 80 + rng() * 140,
      width * 0.7 + rng() * 60,
      y - 70 + rng() * 150,
    ] as const
    const gradient = ctx.createLinearGradient(0, y, width, y)
    gradient.addColorStop(0, 'rgba(30,102,255,0)')
    gradient.addColorStop(0.32, 'rgba(30,102,255,0.82)')
    gradient.addColorStop(0.62, 'rgba(215,160,68,0.7)')
    gradient.addColorStop(1, 'rgba(240,52,52,0)')

    ctx.strokeStyle = gradient
    ctx.lineWidth = 2 + rng() * 2
    ctx.shadowBlur = 20
    ctx.shadowColor = 'rgba(30,102,255,0.5)'
    ctx.beginPath()
    ctx.moveTo(startX, y)
    ctx.bezierCurveTo(cps[0], cps[1], cps[2], cps[3], endX, y + rng() * 30 - 15)
    ctx.stroke()
  }
  ctx.restore()
}

export function createGeneratedVisual(config: VisualConfig): string {
  const canvas = document.createElement('canvas')
  canvas.width = config.width
  canvas.height = config.height
  const ctx = canvas.getContext('2d')
  if (!ctx) return ''

  const rng = createRng(config.seed)
  const { width, height, mode, title } = config

  const bg = ctx.createLinearGradient(0, 0, width, height)
  bg.addColorStop(0, '#050505')
  bg.addColorStop(0.35, '#13152e')
  bg.addColorStop(0.7, '#1b0918')
  bg.addColorStop(1, '#050505')
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, width, height)

  drawGrids(ctx, width, height, 'rgba(248,248,248,0.24)', mode === 'project' ? 44 : 36)
  drawBlueprintShapes(ctx, width, height, rng, mode)
  drawSignals(ctx, width, height, rng)

  ctx.save()
  ctx.globalAlpha = 0.16
  for (let i = 0; i < (mode === 'project' ? 16 : 24); i += 1) {
    const x = rng() * width
    const y = rng() * height
    const size = 2 + rng() * 6
    ctx.fillStyle = rng() > 0.5 ? '#f8f8f8' : rng() > 0.5 ? '#f03434' : '#1e66ff'
    ctx.fillRect(x, y, size, size)
  }
  ctx.restore()

  ctx.save()
  ctx.fillStyle = 'rgba(248,248,248,0.82)'
  ctx.font = mode === 'project' ? '600 32px Sora, Inter, sans-serif' : '600 24px Sora, Inter, sans-serif'
  ctx.textBaseline = 'bottom'
  ctx.fillText(title, 28, height - 28)
  ctx.restore()

  drawNoise(ctx, width, height, 0.05)
  return canvas.toDataURL('image/png')
}
