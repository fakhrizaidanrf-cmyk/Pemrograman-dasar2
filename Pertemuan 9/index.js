function HitungLuasPersegi() {
const s = 5;
const l = s * s; 
console.log(`luas persegi: ${l}`);   
}

function HitungLuasSegitiga(a, t) {
// const a = 10;
// const t = 6;
const LuasSegitiga = 0.5 * a * t
if (LuasSegitiga > 50 ) {
 alert(`LuasSegitiga lebih dari 50`);
}
 else {
 alert(`LuasSegitiga kurang dari atau sama dengan 50`);
 }   
}


function mystery(a, b = 3) {
  return a * b;
}
console.log(mystery(4));

const RumusPersegiPanjang = (panjang, lebar) => {
  const area = panjang * lebar;
  return area;
};

console.log(RumusPersegiPanjang(5, 3)); // 15