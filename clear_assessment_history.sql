-- Script untuk menghapus semua data riwayat assessment
-- Pastikan Anda sudah membackup data jika diperlukan sebelum menjalankan script ini

-- Hapus semua data dari tabel riwayat_assessment
DELETE FROM riwayat_assessment;

-- Reset sequence jika ada (untuk ID auto-increment)
-- Uncomment baris di bawah jika tabel menggunakan sequence
-- ALTER SEQUENCE riwayat_assessment_id_seq RESTART WITH 1;

-- Verifikasi bahwa tabel sudah kosong
SELECT COUNT(*) as total_records FROM riwayat_assessment;

-- Tampilkan pesan konfirmasi
SELECT 'Semua data riwayat assessment berhasil dihapus' as status;

