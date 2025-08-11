const { Pool } = require("pg");

// Konfigurasi koneksi PostgreSQL (sama dengan server.js)
const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "klinik_trah",
  password: "1", // Sesuaikan dengan password database Anda
  port: 5432,
});

async function clearAssessmentHistory() {
  try {
    console.log("🔄 Memulai proses penghapusan data riwayat assessment...");
    
    // Cek jumlah data sebelum dihapus
    const countBefore = await pool.query("SELECT COUNT(*) as total FROM riwayat_assessment");
    console.log(`📊 Jumlah data sebelum dihapus: ${countBefore.rows[0].total}`);
    
    if (countBefore.rows[0].total === 0) {
      console.log("ℹ️  Tabel riwayat_assessment sudah kosong.");
      return;
    }
    
    // Hapus semua data dari tabel riwayat_assessment
    const deleteResult = await pool.query("DELETE FROM riwayat_assessment");
    console.log(`✅ Berhasil menghapus ${deleteResult.rowCount} record dari tabel riwayat_assessment`);
    
    // Cek jumlah data setelah dihapus
    const countAfter = await pool.query("SELECT COUNT(*) as total FROM riwayat_assessment");
    console.log(`📊 Jumlah data setelah dihapus: ${countAfter.rows[0].total}`);
    
    console.log("🎉 Proses penghapusan data riwayat assessment selesai!");
    
  } catch (error) {
    console.error("❌ Error saat menghapus data riwayat assessment:", error.message);
  } finally {
    await pool.end();
    console.log("🔌 Koneksi database ditutup.");
  }
}

// Jalankan fungsi
clearAssessmentHistory();

