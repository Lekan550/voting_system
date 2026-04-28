const poll = new Map();

function addOption(option) {
    if (!option || option.trim() === "") {
        return "Option cannot be empty.";
    }
    if (poll.has(option)) {
        return `Option "${option}" already exists.`;
    }
    poll.set(option, new Set());
    return `Option "${option}" added to the poll.`;
}

function vote(option, voterId) {
    if (!poll.has(option)) {
        return `Option "${option}" does not exist.`;
    }
    const voters = poll.get(option);
    if (voters.has(voterId)) {
        return `Voter ${voterId} has already voted for "${option}".`;
    }
    voters.add(voterId);
    return `Voter ${voterId} voted for "${option}".`;
}

function displayResults() {
    let result = "Poll Results:\n";
    for (const [option, voters] of poll) {
        result += `${option}: ${voters.size} votes\n`;
    }
    return result.trim();
}

console.log(addOption("Turkey"));
console.log(addOption("Morocco"));
console.log(addOption("USA"));
console.log(addOption("Egypt"));
console.log(addOption(""));
console.log(addOption("Turkey"));
console.log(vote("Turkey", "traveler1"));
console.log(vote("Morocco", "traveler2"));
console.log(vote("Turkey", "traveler3"));
console.log(vote("USA", "traveler4"));
console.log(vote("Algeria", "traveler1"));
console.log(vote("Turkey", "traveler1"));
console.log(vote("Egypt", "traveler5"));
console.log(vote("Egypt", "traveler6"));
console.log(vote("Morocco", "traveler7"));

console.log(displayResults());