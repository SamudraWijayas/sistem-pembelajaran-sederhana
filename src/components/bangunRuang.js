import kubusImg from "../assets/img/kubus.png";
import balokImg from "../assets/img/balok.png";
import limas from "../assets/img/limas.png";
import bola from "../assets/img/bola.png";
import kerucut from "../assets/img/kerucut.jpg";
import tabung from "../assets/img/tabung.png";
import prisma from "../assets/img/prisma.png";

const materiBangunRuang = [
  {
    id: 1,
    nama: "Kubus",
    deskripsi:
      "Kubus adalah bangun ruang tiga dimensi yang memiliki 6 sisi berbentuk persegi, 12 rusuk yang sama panjang, dan 8 titik sudut. Setiap sudutnya merupakan sudut siku-siku.",
    gambar: kubusImg,
  },
  {
    id: 2,
    nama: "Balok",
    deskripsi:
      "Balok memiliki 6 sisi berupa persegi panjang, 12 rusuk, dan 8 titik sudut. Panjang, lebar, dan tinggi dari balok bisa berbeda, sehingga bentuknya memanjang.",
    gambar: balokImg,
  },
  {
    id: 3,
    nama: "Prisma",
    deskripsi:
      "Prisma merupakan bangun ruang dengan dua alas sejajar yang bentuknya sama (kongruen), dan sisi-sisi lainnya berbentuk persegi panjang sebagai sisi tegak.",
    gambar: prisma,
  },
  {
    id: 4,
    nama: "Limas",
    deskripsi:
      "Limas didefinisikan sebagai bangun ruang yang memiliki sisi - sisi tegak berbentuk segitiga dan alas berbentuk poligon",
    gambar: limas,
  },
  {
    id: 5,
    nama: "Tabung",
    deskripsi:
      "Tabung adalah bangun ruang yang memiliki dua alas berbentuk lingkaran yang sejajar dan kongruen, serta sisi tegak berbentuk bidang lengkung.",
    gambar: tabung,
  },
  {
    id: 6,
    nama: "Kerucut",
    deskripsi:
      "Kerucut memiliki satu alas berbentuk lingkaran dan satu titik puncak. Bangun ini memiliki sisi lengkung dan satu sisi alas.",
    gambar: kerucut,
  },
  {
    id: 7,
    nama: "Bola",
    deskripsi:
      "Bola adalah bangun ruang yang dibentuk oleh semua titik yang berjarak sama dari titik pusatnya. Bola tidak memiliki sisi datar maupun titik sudut.",
    gambar: bola,
  },
];

export default materiBangunRuang;
