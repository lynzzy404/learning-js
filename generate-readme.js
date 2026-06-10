const fs = require('fs');
const path = require('path');

let readmeContent = `# 🚀 Catatan Belajar JavaScript Gwehj\n\n`;
readmeContent += `Repository ini otomatis terupdate setiap gw nambah materi baru.\n\n`;
readmeContent += `## 📚 Daftar Materi\n\n`;

// Baca semua file/folder di direktori saat ini
const files = fs.readdirSync(__dirname);

// Filter cuma folder materi aja
const materiFolders = files.filter(file => {
    const isDirectory = fs.statSync(path.join(__dirname, file)).isDirectory();
    return isDirectory && !file.startsWith('.') && file !== 'node_modules' && file !== '#Materi';
});

if (materiFolders.length === 0) {
    readmeContent += `_Belum ada materi yang ditambahkan._\n`;
} else {
    materiFolders.forEach((folder, index) => {
        const formattedName = folder.replace(/-/g, ' ');
        readmeContent += `### ${index + 1}. [${formattedName}](./${folder})\n`;

        // Jalur ke dalam folder materi
        const folderPath = path.join(__dirname, folder);
        const innerFiles = fs.readdirSync(folderPath);

        // Cari file .js di dalam folder tersebut
        const jsFiles = innerFiles.filter(f => f.endsWith('.js'));

        if (jsFiles.length > 0) {
            readmeContent += `**Ringkasan Materi:**\n`;
            
            jsFiles.forEach(jsFile => {
                const filePath = path.join(folderPath, jsFile);
                const fileContent = fs.readFileSync(filePath, 'utf-8');
                
                // Ambil baris pertama dari file bwt dijadiin ringkasan
                const firstLine = fileContent.split('\n')[0].trim();
                
                // Cek apakah baris pertama itu komentar (diawali //)
                if (firstLine.startsWith('//')) {
                    const ringkasan = firstLine.replace('//', '').trim();
                    readmeContent += `* 📝 *${jsFile}*: ${ringkasan}\n`;
                } else {
                    readmeContent += `* 📝 *${jsFile}*: _Belum ada ringkasan materi (tambahkan komentar // di baris pertama file JS kamu)._\n`;
                }
            });
        } else {
            readmeContent += `_Folder ini masih kosong atau belum ada file .js_\n`;
        }
        readmeContent += `\n---\n\n`; // Pembatas antar materi
    });
}

// Tulis ke README.md
fs.writeFileSync(path.join(__dirname, 'README.md'), readmeContent);
console.log('✅ README.md & Ringkasan otomatis berhasil di-update, cuy!');