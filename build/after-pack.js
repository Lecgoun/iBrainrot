const fs = require('fs');
const path = require('path');

exports.default = async function afterPack(ctx) {
  if (ctx.electronPlatformName !== 'win32') return;
  for (const file of ['dxcompiler.dll', 'dxil.dll', 'vk_swiftshader.dll', 'vk_swiftshader_icd.json', 'vulkan-1.dll']) {
    const p = path.join(ctx.appOutDir, file);
    if (fs.existsSync(p)) { fs.rmSync(p); console.log(`  • trimmed ${file}`); }
  }
};
