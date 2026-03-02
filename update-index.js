const fs = require('fs');
let c = fs.readFileSync('C:\\Users\\Admin\\.openclaw\\workspace\\mission-control\\index.html', 'utf8');

const oldTab = '<div class="nav-tab" data-view="people" onclick="switchView(\'people\')">Team</div>';
const newTab = oldTab + '\n                <div class="nav-tab" data-view="analytics" onclick="switchView(\'analytics\')">📊 Analytics</div>';

c = c.replace(oldTab, newTab);

// Add analytics view section
const analyticsView = `
    <div id="analytics-view" class="view" style="display: none;">
        <iframe src="analytics.html" style="width: 100%; height: calc(100vh - 120px); border: none; border-radius: 8px; background: #0f172a;"></iframe>
    </div>
`;

c = c.replace('</body>', analyticsView + '\n</body>');

fs.writeFileSync('C:\\Users\\Admin\\.openclaw\\workspace\\mission-control\\index.html', c);
console.log('Done');
