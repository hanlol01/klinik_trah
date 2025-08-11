export const suratService = {
  async getKeterangan(patientId: string) {
    const res = await fetch(`http://localhost:3001/surat-keterangan/${patientId}`);
    if (!res.ok) throw new Error('Gagal mengambil keterangan');
    return res.json();
  },

  async saveKeterangan(patientId: string, keterangan: string) {
    const res = await fetch(`http://localhost:3001/surat-keterangan`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ patient_id: patientId, keterangan }),
    });
    if (!res.ok) throw new Error('Gagal menyimpan keterangan');
    return res.json();
  },
};


