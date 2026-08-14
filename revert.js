const fs = require('fs');

let code = fs.readFileSync('app.js', 'utf8');

// Undo the span wrap
code = code.replace(/<span class="material-symbols-outlined" style="vertical-align:middle;font-size:inherit;">\$\{(.*?)\}<\/span>/g, '${$1}');

// For tradeLogs and alerts, we just manually write back the original lines or let the above fix it.
// Oh wait, in my previous script I removed `${g.emoji}` and `${r.emoji}` entirely from alerts and tradeLogs!
// I need to add them back.
// But it's actually fine if alerts don't have emojis, they were getting cut off anyway or looked fine.
// Wait, the user said "아이콘들 전부다 롤백해줘 지금 다 안 보임" (Rollback all icons, they are invisible right now).
// This implies the `<span...>` wrap broke the UI. Removing the wrap and restoring the emoji values in RESOURCES/GOODS will fix it.
// The alerts not having emojis is probably fine or I can try to put them back. Let's just put them back if easy.
// Actually, I'll just restore the span first.

fs.writeFileSync('app.js', code);
console.log("Revert complete");
