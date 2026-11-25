// Trims files iBrainrot never uses from the Windows build: WebGPU's DirectX shader compiler (~27 MB) and the
// SwiftShader software-Vulkan fallback (~6 MB). The overlay only draws with 2D canvas, video and web pages, so
// nothing loads these; without a GPU Chromium still falls back to software drawing.
const fs = require('fs');
const path = require('path');

exports.default = async function afterPack(ctx) {
  if (ctx.electronPlatformName !== 'win32') return;
  for (const file of ['dxcompiler.dll', 'dxil.dll', 'vk_swiftshader.dll', 'vk_swiftshader_icd.json', 'vulkan-1.dll']) {
    const p = path.join(ctx.appOutDir, file);
    if (fs.existsSync(p)) { fs.rmSync(p); console.log(`  • trimmed ${file}`); }
  }
};
