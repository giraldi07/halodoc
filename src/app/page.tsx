
import { redirect } from 'next/navigation';

export default function RootPage() {
  // Mengalihkan pengunjung langsung ke halaman validasi spesifik
  redirect('/validasi/rekomendasi-istirahat/giraldi-prama');
}
