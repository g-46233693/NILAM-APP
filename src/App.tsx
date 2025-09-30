import React, { useState } from "react";

const App: React.FC = () => {
  const [form, setForm] = useState({
    nama: "",
    tahun: "2025",
    bulan: "Januari",
    kelas: "",
    jenisBahan: "",
    kategori: "",
    bahasa: "",
    tajuk: "",
    mukaSurat: "",
    rumusan: ""
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("https://script.google.com/macros/s/AKfycbxc0Zx5n9QuB5vVC4CwSdqsdb55qyPs7iI0YZoqn3tsebBgivaNO5zo4u2p4hLaKYmU3g/exec", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, secret: "XBA6107@NILAM" })
      });
      alert("Rekod berjaya dihantar!");
    } catch (err) {
      alert("Ralat menghantar rekod!");
    }
  };

  return (
    <div style={{ maxWidth: "600px", margin: "20px auto", fontFamily: "Arial" }}>
      <h2>Rekod Bacaan NILAM</h2>
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        <input type="text" name="nama" placeholder="Nama Murid" value={form.nama} onChange={handleChange} required />
        
        <select name="tahun" value={form.tahun} onChange={handleChange}>
          {Array.from({ length: 41 }, (_, i) => 2020 + i).map((y) => (
            <option key={y} value={y}>{y}</option>
          ))}
        </select>

        <select name="bulan" value={form.bulan} onChange={handleChange}>
          {[
            "Januari","Februari","Mac","April","Mei","Jun",
            "Julai","Ogos","September","Oktober","November","Disember"
          ].map((b) => (
            <option key={b} value={b}>{b}</option>
          ))}
        </select>

        <input type="text" name="kelas" placeholder="Kelas" value={form.kelas} onChange={handleChange} required />

        <select name="jenisBahan" value={form.jenisBahan} onChange={handleChange} required>
          <option value="">--Jenis Bahan--</option>
          <option value="Digital">Bahan Digital</option>
          <option value="Bukan Buku">Bahan Bukan Buku</option>
          <option value="Buku">Bahan Buku</option>
        </select>

        <select name="kategori" value={form.kategori} onChange={handleChange} required>
          <option value="">--Kategori--</option>
          <option value="Fiksyen">Fiksyen</option>
          <option value="Bukan Fiksyen">Bukan Fiksyen</option>
        </select>

        <select name="bahasa" value={form.bahasa} onChange={handleChange} required>
          <option value="">--Bahasa--</option>
          <option value="Bahasa Melayu">Bahasa Melayu</option>
          <option value="Bahasa Inggeris">Bahasa Inggeris</option>
          <option value="Lain-lain">Lain-lain</option>
        </select>

        <input type="text" name="tajuk" placeholder="Tajuk Bahan Bacaan" value={form.tajuk} onChange={handleChange} required />
        <input type="number" name="mukaSurat" placeholder="Jumlah Muka Surat" value={form.mukaSurat} onChange={handleChange} required />
        <textarea name="rumusan" placeholder="Rumusan / Pengajaran" value={form.rumusan} onChange={handleChange} required />

        <button type="submit">Hantar Rekod</button>
      </form>
    </div>
  );
};

export default App;
