// tạo class team chua thuoc tinh name, players (mang cau thu)
class Team {
    name: string;
    players: string[];

    constructor(name: string) {
        this.name = name;
        this.players = [];
    }
    // them danh sach cau thu
    addPlayer(playerName: string): number {
        this.players.push(playerName);
        //console.log(`Da them cau thu: ${playerName} vao doi ${this.name}`);
        return this.players.length;
    }

    getPlayers(): string[] {
        return this.players;
    }
}

const team = new Team("Ha Noi");

const currentCount = team.addPlayer("Dinh Bac");
console.log(`Da them cau thu thành công. Hiện có: ${currentCount} cầu thủ.`);

const playersList = team.getPlayers();

console.log(`--- Danh sach cau thu doi ${team.name} ---`);
if (playersList.length === 0) {
    console.log("Chua co cau thu nao.");
} else {
    playersList.forEach((player, index) => {
        console.log(`${index + 1}. ${player}`);
    });
}
