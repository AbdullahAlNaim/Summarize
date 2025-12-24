const fs = require('node:fs');

const args = process.argv.slice(2);
const filename = args[0];

if (!filename) {
    console.error("Error: Missing filename as an argument.");
    console.error("Usage: node summarize.js <filename>");
    process.exit(1);
}

fs.readFile(filename, 'utf8', (err, data) => {
    if (err) {
        console.log(err);
        return;
    }

    let logs = data.split('\n');

    let startTime = '';
    let endTime = '';
    let eventsCount = 0;
    let levelCount = {}; 
    let resLevelCount = '';
    let topCustomerNameCount = {};
    let resTopCustomerNameCount = '';
    let topErrorCode = {};
    let resTopErrorCode = ''
    let skipped = 0;

    function addToLevelCount(key) {
        if (levelCount[key]) {
            levelCount[key] += 1;
        } else {
            levelCount[key] = 1
        }
    }

    function addToTopCustomerNameCount(key) {
        if (topCustomerNameCount[key]) {
            topCustomerNameCount[key] += 1;
        } else {
            topCustomerNameCount[key] = 1
        }
    }

    function addToTopErrorCodeCount(key) {
        if (topErrorCode[key]) {
            topErrorCode[key] += 1;
        } else {
            topErrorCode[key] = 1
        }
    }
    
    for(let i = 0; i < logs.length; i++) {
        if (!logs[i]) {
            skipped++;
            continue;
        }

        row = logs[i].split(' | ')
        if (row.length < 3) {
            skipped++;
            continue;
        }

        try {
            if (!startTime) {
                startTime = row[0].trim();
            }
            endTime = row[0].trim();

            let level = row[2].split('=')[1].trim();
            addToLevelCount(level);

            let customerName = row[1].split('=')[1].trim();
            addToTopCustomerNameCount(customerName);

            let error = row[2].split('=')[1].trim();
            if (error == 'error') {
                code = row[3].split('=')[1].trim();
                addToTopErrorCodeCount(code);
            }
            
            eventsCount++;
        } catch (e) {
            continue;
        }

    }

    Object.entries(levelCount).forEach(([key, value]) => {
        resLevelCount += `${key}=${value} `
    });

    Object.entries(topCustomerNameCount).forEach(([key, value]) => {
        resTopCustomerNameCount += `${key}=${value} `;
    });

    Object.entries(topErrorCode).forEach(([key, value]) => {
        resTopErrorCode += `${key}=${value} `});
    
    
    summary = `Total events: ${eventsCount}\nBy level: ${resLevelCount}\nTop customers by event count: ${resTopCustomerNameCount}\nTop error codes (level=error only): ${resTopErrorCode}\nTime range: ${startTime} → ${endTime}`

    console.log(summary)
    console.log(`Skipped lines: ${skipped}`);
});
