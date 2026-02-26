// let choice=0;
// let squad = [
//   { id: 1, name: "Nguyen Van A", goals: 10, position: "FW" },

//   { id: 2, name: "Tran Van B", goals: 5, position: "MF" },

//   { id: 3, name: "Le Van C", goals: 0, position: "DF" },

//   { id: 4, name: "Pham Van D", goals: 12, position: "FW" },

//   { id: 5, name: "Dang Van E", goals: 0, position: "GK" },
// ];

// /**
//  * Ham hien thi danh sach cau thu
//  * @param {*} squad ng chua danh sach cau thu
//  * @author Dat (26/2/2026)
//  */
// const renderData = (squad) => {
//   squad.forEach((member) => {
//     console.log(
//       `Mã [${member.id}] - [${member.name}] ([${member.position}]): [${member.goals}] bàn`,
//     );
//   });
// };

// const addPlayer = (squad, player) => {
//   //them phan tu vao dau mang
//   squad.unshift(player);
// };

// const findPlayer = (squad, id) => {
//   const player = squad.find((player) => player.id == id);
//   return player;
// };
// do {
//   choice =Number( prompt(`
// --- FOOTBALL MANAGER PRO ---

// 1. Xem đội hình

// 2. Thêm cầu thủ

// 3. Tìm kiếm (theo ID)

// 4. Cập nhật bàn thắng

// 5. Xóa cầu thủ (Chuyển nhượng)

// 0. Thoát`));


//   switch (choice) {
//     case 1:
//       console.log("Danh sach cau thu");
//       renderData(squad);
//       break;
//     case 2:
//       const name = prompt("Nhap ten cau thu: ");
//       const goals = +prompt("Nhap so ban thang: ");
//       const position = prompt("Nhap vi tri cua cau thu: ");
//       const id = squad.length + 1;

//       //Gom tat ca cac thong tin tren thanh 1 doi tuong
//       const newPlayer = {
//         id,
//         name,
//         position,
//         goals,
//       };

//       addPlayer(squad, newPlayer);
//       alert("Them cau thu thanh cong");
//       break;
//     case 3:
//       const playerId = prompt("Nhap id can tim kiem");
//       const resultFind = findPlayer(squad, playerId);
//       if (resultFind) {
//         console.log(
//           `Mã [${member.id}] - [${member.name}] ([${member.position}]): [${member.goals}] bàn`,
//         );
//       }else{
//         console.log("Khong tim thay cau thu")
//       }
//       break;
//     case 4:
//       break;
//     case 5:
//       break;
//     case 0:
//       alert("Thoat chuong trinh");
//       break;
//     default:
//       break;
//   }
// } while (choice != 0);

let choice = 0;

let squad = [
  { id: 1, name: "Nguyen Van A", goals: 10, position: "FW" },
  { id: 2, name: "Tran Van B", goals: 5, position: "MF" },
  { id: 3, name: "Le Van C", goals: 0, position: "DF" },
  { id: 4, name: "Pham Van D", goals: 12, position: "FW" },
  { id: 5, name: "Dang Van E", goals: 0, position: "GK" },
];

const renderData = (squad) => {
  console.log("=== DANH SACH DOI BONG ===");
  squad.forEach((player) => {
    console.log(
      `Mã ${player.id} - ${player.name} (${player.position}): ${player.goals} bàn`
    );
  });
};

const addPlayer = (squad) => {
  const name = prompt("Nhap ten cau thu: ");
  const goals = +prompt("Nhap so ban thang: ");
  const position = prompt("Nhap vi tri: ");

  const id =
    squad.length > 0
      ? Math.max(...squad.map((p) => p.id)) + 1
      : 1;

  const newPlayer = { id, name, goals, position };

  squad.push(newPlayer);
  alert("Them cau thu thanh cong");
};

const findPlayer = (squad) => {
  const playerId = +prompt("Nhap ID can tim: ");
  const player = squad.find((p) => p.id === playerId);

  if (player) {
    console.log(
      `Mã ${player.id} - ${player.name} (${player.position}): ${player.goals} bàn`
    );
  } else {
    console.log("Khong tim thay cau thu");
  }
};

const updateGoals = (squad) => {
  const playerId = +prompt("Nhap ID cau thu vua ghi ban: ");
  const player = squad.find((p) => p.id === playerId);

  if (player) {
    player.goals += 1;
    console.log(
      `Da cap nhat: ${player.name} hien co ${player.goals} ban thang`
    );
  } else {
    console.log("Khong tim thay cau thu");
  }
};

const deletePlayer = (squad) => {
  const playerId = +prompt("Nhap ID cau thu can xoa: ");
  const index = squad.findIndex((p) => p.id === playerId);

  if (index !== -1) {
    const removed = squad.splice(index, 1);
    console.log(`Da xoa cau thu ${removed[0].name}`);
  } else {
    console.log("Khong tim thay cau thu");
  }
};

do {
  choice = Number(prompt(`
--- FOOTBALL MANAGER PRO ---

1. Xem doi hinh
2. Them cau thu
3. Tim kiem (theo ID)
4. Cap nhat ban thang
5. Xoa cau thu
0. Thoat
`));

  switch (choice) {
    case 1:
      renderData(squad);
      break;
    case 2:
      addPlayer(squad);
      break;
    case 3:
      findPlayer(squad);
      break;
    case 4:
      updateGoals(squad);
      break;
    case 5:
      deletePlayer(squad);
      break;
    case 0:
      alert("Thoat chuong trinh");
      break;
    default:
      alert("Lua chon khong hop le");
      break;
  }
} while (choice !== 0);
