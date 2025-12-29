/**
 *  asynchoronus dan synchoronus
 *
 * Promise terdapat 3 status:
 * 1. Pending (Tertunda)
 * 2. Fullfiled/resolved (terpenuhi)
 * 3. Rejected (ditolak)
 *
 */
function rebusAir() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("Rebus air");
    }, 3000);
  });
}

function masakMie() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("Masak mie");
    }, 2000);
  });
}

function makanMie() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("Makan mie");
    }, 4000);
  });
}

// rebusAir()
//   .then((outRebus) => {
//     console.log(outRebus);
//     return masakMie();
//   })

//   .then((outMasak) => {
//     console.log(outMasak);
//     return makanMie();
//   })
//   .then((outMakan) => {
//     console.log(outMakan);
//   })
//   .catch((error) => {
//     console.log(`Gagal ${error}`);
//   });

async function buatMie() {
    try {
        const outRebus = await rebusAir();
        console.log(outRebus);

        const outMasak = await masakMie();
        console.log(outMasak);

        const outMakan = await makanMie();
        console.log(outMakan);
        
        
    } catch (error) {
        console.error(`Gagal: ${error}`);
    }
}
buatMie();
// ============== di bawah ini ada callback dalam callback
// maka kita tangani dengan promise  dia atas ada promise
// karna kita di bawah ini ingin berurutan dari rebus air masak mie dan makan mie
// pake callback dalam callback cara itu tidak rekomen krna banyak callback dalam callback
// ==============================

// default setTimeout itu asynchoronus
// function rebusAir(callback) {
//   setTimeout(() => {
//     console.log("Rebus air");
//     callback();
//   }, 3000);
// }

// function Masakmie(callback) {
//   setTimeout(() => {
//     console.log("Masak mie");
//     callback();
//   }, 2000);
// }

// function makanMie() {
//   setTimeout(() => {
//     console.log("Makan mie");
//   }, 4000);
// }

//    rebusAir(() =>{ // callback heal callback dalam callback
//      Masakmie(() => {
//         makanMie();
//      });
//    });
