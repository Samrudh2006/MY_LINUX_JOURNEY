const fs = require('fs');
const path = require('path');

const iconSrc = path.join(__dirname, 'icon-512.png');
const resDir = path.join(__dirname, 'android', 'app', 'src', 'main', 'res');

if (fs.existsSync(iconSrc) && fs.existsSync(resDir)) {
  const mipmapDirs = ['mipmap-hdpi', 'mipmap-mdpi', 'mipmap-xhdpi', 'mipmap-xxhdpi', 'mipmap-xxxhdpi'];
  mipmapDirs.forEach((dir) => {
    const targetFolder = path.join(resDir, dir);
    if (fs.existsSync(targetFolder)) {
      ['ic_launcher.png', 'ic_launcher_round.png', 'ic_launcher_foreground.png'].forEach((iconName) => {
        fs.copyFileSync(iconSrc, path.join(targetFolder, iconName));
      });
      console.log(`✓ Updated icons in ${dir}`);
    }
  });
}
