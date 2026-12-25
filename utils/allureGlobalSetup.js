import fs from 'node:fs';
import path from 'node:path';

async function globalSetup() {
    fs.rmSync(path.resolve('reports/allure-results'), {
        recursive: true,
        force: true,
    });
}

export default globalSetup;
