class Team {
    name: string;
    players: string[];

    constructor(name: string, players: string[]) {
        this.name = name;
        this.players = players;
    }

    addPlayer(name: string) {
        this.players.push(name);
    }

    // 1st way: list out team member
    listPlayers() {
        console.log(`Team name: ${this.name}`);
        console.log(`Team members: ${this.players.join(', ')}`);
    }

    // 2nd way: list out team member :
    listPlayers2() {
        console.log(`Team members (2nd way): `);
        this.players.forEach(player => { console.log(player) });
    }


}

const team = new Team("HAGL", ["Justin", "Andrea", "Etos"]);
console.log(team);

const playerList = ["Beckham", "David", "Ronaldo", "Messi", "Subasa"];
for (const player of playerList) {
    team.addPlayer(player);
}
console.log("New team: ", team);

team.listPlayers();
team.listPlayers2();

