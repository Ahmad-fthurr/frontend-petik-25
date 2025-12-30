

/**
 * TODO 1.
 * Buat array of object users (5 users).
 * Object memiliki property: name, age, major.
 * Note: Gunakan JavaScript Modern.
 */
const users = [
  {name: "Ucup", age: 19, major: "Pendidikan" },
  {name: "Rama", age: 20, major: "Bisnis Analisis" },
  {name: "Nurul", age: 21, major: "Farmasi" },
  {name: "Dani", age: 22, major: "Hukum" },
  {name: "Yati", age: 23, major: "Teknik Informatika" },
];

/**
 * Helper async
 * Jangan dihapus
 */
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * TODO 2
 * Buat function all (ASYNC):
 * Menampilkan semua data user.
 * Hint:
 * - Gunakan async/await
 * - Gunakan for / for-of
 */
const all = async () => {
  await delay(300);
  // isi di sini
  for (const duck of users) {
    console.log(duck)
  }
};

/**
 * TODO 3
 * Buat function store (ASYNC):
 * Menambahkan user baru.
 * Hint:
 * - Gunakan async/await
 * - Gunakan method push
 * - Setelah menambah data, tampilkan semua user
 */
const store = async (user) => {
  await delay(300);
  // isi di sini

  users.push(user);  
  await all();
};


/**
 * TODO 4
 * Buat function update (ASYNC):
 * Mengedit data user berdasarkan index.
 * Hint:
 * - Gunakan async/await
 * - Gunakan splice
 * - Setelah update, tampilkan semua user
 */
const update = async (index, user) => {
  await delay(300);
  // isi di sini

  users.splice(index, 1, user);
  await all();
};



/**
 * TODO 5
 * Buat function destroy (ASYNC):
 * Menghapus data user berdasarkan index.
 * Hint:
 * - Gunakan async/await
 * - Gunakan splice
 * - Setelah delete, tampilkan semua user
 */
const destroy = async (index) => {
  await delay(300);
  // isi di sini
  users.splice(index, 2)
  await all();
};

/**
 * Function main.
 * Jangan edit atau hapus function main.
 * Function ini untuk testing task.
 */
async function main() {
  console.log("# Get All Users");
  await all();

  console.log("\n # Add New User: Sabiq");
  const newUser = {
    name: "Sabiq",
    age: 20,
    major: "Informatics",
  };
  await store(newUser);

  console.log("\n # Edit User: Isfa");
  const editedIndex = 1;
  const editedUser = {
    name: "Isfhani Ghiyath",
    age: 23,
    major: "English",
  };
  await update(editedIndex, editedUser);

  console.log("\n # Delete User: Nurul");
  const deletedIndex = 2;
  await destroy(deletedIndex);
}

main();

/**
 * Jangan hapus exports.
 * Exports ini untuk tujuan testing.
 */
module.exports = { users, all, store, update, destroy };
