
export interface MedicalCertificate {
  id: string;
  patient: {
    name: string;
    dob: string;
    gender: 'Male' | 'Female' | string;
    age: number;
  };
  note: {
    issuedDate: string;
    diagnosis: string;
    startDate: string;
    endDate: string;
  };
  doctor: {
    name: string;
    specialization: string;
    sip: string;
    avatarUrl?: string;
  };
  status: 'verified' | 'pending' | 'invalid';
}

export const certificates: Record<string, MedicalCertificate> = {
  'HDC-2026-02-28-GP': {
    id: 'HDC-2026-02-28-GP',
    patient: {
      name: 'Giraldi Prama Yudistira',
      dob: '7 Mei 2000',
      gender: 'Laki-laki (Male)',
      age: 25,
    },
    note: {
      issuedDate: '28 Februari 2026',
      diagnosis: 'Demam / Peningkatan Suhu tubuh yang dapat disebabkan oleh infeksi maupun non infeksi. Diagnosa tersebut diberikan atas gejala yang dijelaskan pasien pada saat konsultasi.',
      startDate: '28 Februari 2026',
      endDate: '28 Februari 2026',
    },
    doctor: {
      name: 'Dr. Aditiya Ronaldi M.K.M',
      specialization: 'General Practitioner (Dokter Umum)',
      sip: '446-DGT-1700745345-15.17.04.1003-DPMPTSP-SIPD-2023',
      avatarUrl: 'https://picsum.photos/seed/dr-aditiya/200/200',
    },
    status: 'verified',
  },
};

export function getCertificateById(id: string): MedicalCertificate | null {
  return certificates[id] || null;
}
