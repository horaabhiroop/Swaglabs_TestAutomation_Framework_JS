const fs = require('fs');
const path = require('path');
const yaml = require('js-yaml');

/**
 * Utility class to load configuration data from YAML files.
 */
class ConfigLoader {
    static loadTestData() {
        const filePath = path.join(__dirname, '../../testdata/testdata.yml');
        try {
            const fileContents = fs.readFileSync(filePath, 'utf8');
            return yaml.load(fileContents);
        } catch (error) {
            throw new Error(`CRITICAL: Test data file not found at ${filePath}: ${error.message}`);
        }
    }
}

module.exports = ConfigLoader;

