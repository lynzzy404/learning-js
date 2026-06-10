const fs = require('fs');
const path = require('path');

// 1. Tentukan judul utama README
let readmeContent = `# 🚀 Catatan Belajar JavaScript Gwehj\n\n`;
readmeContent += `Repository ini otomatis terupdate setiap gw nambah materi baru.\n\n`;
readmeContent += `## 📚 Daftar Materi\n`;

// 2. Baca semua file/folder di direktori saat ini
const files = fs.readdirSync(__dirname);

// 3. Filter biar cuma folder materi aja yang masuk (abaikan file script, git, dll)
const materiFolders = files.filter(file => {
    const isDirectory = fs.statSync(path.join(__dirname, file)).isDirectory();
    return isDirectory && !file.startsWith('.') && file !== 'node_modules';
});

// 4. Susun daftar materi ke format Markdown
if (materiFolders.length === 0) {
    readmeContent += `_Belum ada materi yang ditambahkan._\n`;
} else {
    materiFolders.forEach((folder, index) => {
        // Mengubah nama folder jadi lebih rapi (contoh: "01-variabel" jadi "01. Variabel")
        const formattedName = folder.replace(/-/g, ' ');
        readmeContent += `${index + 1}. [${formattedName}](./${folder})\n`;
    });
}

// 5. Tulis hasilnya ke file README.md
fs.writeFileSync(path.join(__dirname, 'README.md'), readmeContent);

console.log('README.md berhasil diupdate otomatis!');