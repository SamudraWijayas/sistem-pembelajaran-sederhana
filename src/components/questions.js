import kubusImg from "../assets/img/kubus.png";
import balokImg from "../assets/img/balok.png";
import prismaImg from "../assets/img/prisma.png";

const questions = [
  {
    id: 1,
    question: "Perhatikan gambar kubus berikut dengan sisi 5 cm. Hitunglah luas permukaan kubus tersebut!",
    image: kubusImg,
    explanation:
      "Luas permukaan kubus = 6 × s² = 6 × 5² = 6 × 25 = 150 cm².",
    correctAnswer: "150 cm²",
  },
  {
    id: 2,
    question: "Perhatikan gambar balok dengan panjang 8 cm, lebar 4 cm, dan tinggi 3 cm. Hitunglah volume balok tersebut!",
    image: balokImg,
    explanation:
      "Volume balok = p × l × t = 8 × 4 × 3 = 96 cm³.",
    correctAnswer: "96 cm³",
  },
  {
    id: 3,
    question: "Perhatikan prisma segitiga dengan alas segitiga siku-siku dengan alas 6 cm dan tinggi 4 cm, serta tinggi prisma 10 cm. Hitunglah volume prisma tersebut!",
    image: prismaImg,
    explanation:
      "Luas alas segitiga = 1/2 × 6 × 4 = 12 cm². Volume prisma = luas alas × tinggi = 12 × 10 = 120 cm³.",
    correctAnswer: "120 cm³",
  },
  {
    id: 4,
    question: "Perhatikan gambar kubus dengan sisi 7 cm. Hitunglah keliling salah satu sisi kubus tersebut!",
    image: kubusImg,
    explanation:
      "Keliling sisi kubus = 4 × s = 4 × 7 = 28 cm.",
    correctAnswer: "28 cm",
  },
];

export default questions;
