// Task 1: System Overview

// Objective: Retrieve basic system information.
// Instructions:

// Use the os module to print the following:

// OS type (Windows/Linux/macOS)

// Platform

// Architecture (32-bit or 64-bit)

// Hostname

// System uptime in hours and minutes

// Hint: os.type(), os.platform(), os.arch(), os.hostname(), os.uptime()

// Task 2: Memory Checker

// Objective: Monitor system memory.
// Instructions:

// Print total system memory and free memory in GB.

// Calculate the percentage of memory used.

// Hint: os.totalmem(), os.freemem()

// Task 3: CPU Information

// Objective: Analyze CPU cores and details.
// Instructions:

// Retrieve the number of CPU cores.

// Print the model and speed of each CPU core.

// Display the average CPU speed.

// Hint: os.cpus()

// Task 4: User Info Dashboard

// Objective: Fetch information about the current user.
// Instructions:

// Print the username, home directory, and shell of the current user.

// Display a friendly greeting:

// Hello [username], welcome to your system!


// Hint: os.userInfo()


// Task 5: Network Interfaces

// Objective: Examine network interfaces.
// Instructions:

// List all network interfaces along with their IP addresses and MAC addresses.

// Separate interfaces by internal (loopback) vs external.

// Hint: os.networkInterfaces()

// 💡 Extension Challenge (Optional):
// Combine all tasks into a single CLI tool called sysinfo.js that prints a nicely formatted system report when executed:

// node sysinfo.js
 
const os=require("os");

TASK 1-----------------------------------------------------------------

console.log(os.type());

console.log(os.platform());

console.log(os.arch());

console.log(os.hostname());

const uptimeSeconds = os.uptime();
const hours = Math.floor(uptimeSeconds / 3600);
const minutes = Math.floor((uptimeSeconds % 3600) / 60);

console.log(`System Uptime: ${hours} hours ${minutes} minutes`);

TASK 2-----------------------------------------------------------------


const totalMem = os.totalmem();
const freeMem = os.freemem();

const totalGB = (totalMem / (1024 ** 3)).toFixed(2);
const freeGB = (freeMem / (1024 ** 3)).toFixed(2);


const usedMem = totalMem - freeMem;
const usedPercent = ((usedMem / totalMem) * 100).toFixed(2);

console.log("Total Memory:", totalGB, "GB");
console.log("Free Memory:", freeGB, "GB");
console.log("Memory Used:", usedPercent + "%");

TASK 3---------------------------------------------------------------

const cpus=os.cpus();
console.log("number of cpu cores:",cpus.length);
cpus.forEach((cpu, index) => {
    console.log(`Core ${index + 1}:`);
    console.log("  Model:", cpu.model);
    console.log("  Speed:", cpu.speed, "MHz");
});


let totalSpeed = 0;

cpus.forEach(cpu => {
    totalSpeed += cpu.speed;
});

const averageSpeed = (totalSpeed / cpus.length).toFixed(2);

console.log("Average CPU Speed:", averageSpeed, "MHz");

TASK 4-----------------------------------------------------------


const user = os.userInfo();

// Print username, home directory, and shell
console.log("Username:", user.username);
console.log("Home Directory:", user.homedir);
console.log("Shell:", user.shell);

// Friendly greeting
console.log(`Hello ${user.username}, welcome to your system!`);

TASK 5-------------------------------------------------------------------


const interfaces = os.networkInterfaces();

console.log("=== External Interfaces ===");
for (const name in interfaces) {
    interfaces[name].forEach(info => {
        if (!info.internal) {  // external interface
            console.log(`Interface: ${name}`);
            console.log(`  IP Address: ${info.address}`);
            console.log(`  MAC Address: ${info.mac}`);
        }
    });
}

console.log("\n=== Internal Interfaces (Loopback) ===");
for (const name in interfaces) {
    interfaces[name].forEach(info => {
        if (info.internal) {  // loopback
            console.log(`Interface: ${name}`);
            console.log(`  IP Address: ${info.address}`);
            console.log(`  MAC Address: ${info.mac}`);
        }
    });
}






