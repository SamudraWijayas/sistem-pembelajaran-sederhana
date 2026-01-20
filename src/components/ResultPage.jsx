import jsPDF from "jspdf";
import html2canvas from "html2canvas";

export default function ResultPage() {
  const handlePrint = () => window.print();

  const handlePDF = () => {
    const input = document.getElementById("print-area");
    html2canvas(input).then((canvas) => {
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF();
      pdf.addImage(imgData, "PNG", 10, 10);
      pdf.save("hasil-belajar.pdf");
    });
  };

  return (
    <div className="p-6 text-center" id="print-area">
      <h2 className="text-2xl font-bold">Hasil Belajar</h2>
      <p>Nama: Siswa Contoh</p>
      <p>Skor: Lihat dari database</p>
      <button onClick={handlePrint} className="mt-4 bg-green-600 text-white px-4 py-2 rounded">Cetak</button>
      <button onClick={handlePDF} className="ml-2 bg-blue-600 text-white px-4 py-2 rounded">PDF</button>
    </div>
  );
}