class player {

    nameOfPlayer: string;
    age: number;
    country: string;
    position: string;

    constructor(nameOfPlayer: string, age: number, country: string, position: string) {

        this.nameOfPlayer = nameOfPlayer;
        this.age = age;
        this.country = country;
        this.position = position;
    }


}
class team {

    name: string;

    players: player[];

    constructor(name: string) {
        this.name = name;
        this.players = [];
    }

    /// thêm cầu thủ
    addPlayer(a: player): void {
        this.players.push(a);

    }
    /// Liệt kê tất cả các cầu thủ trong đội.

    listPlayers() {
         console.log("Danh sách thông tin các cầu thủ\n");
        this.players.forEach(i => {
          
            console.log(`Name: ${i.nameOfPlayer}\n`);
            console.log(`Age: ${i.age}\n`);
            console.log(`Country: ${i.country}\n`);
            console.log(`Position: ${i.position}\n`);

        })

    }

}
const p1=new player("Nguyễn Văn A",20,"Hà Nội","Tiền Đạo");
const p2=new player("Nguyễn Văn B",25,"Hải Phòng","Tiền vệ");
const p3=new player("Nguyễn Văn C",30,"Hà Nam","Thủ Môn");

const t1=new team("Công An Hà Nội");

t1.addPlayer(p1);
t1.addPlayer(p2);
t1.addPlayer(p3);

t1.listPlayers();