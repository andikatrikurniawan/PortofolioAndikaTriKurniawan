
import type { ProjectItem } from '../data/portfolioData';
import { useEffect, useState } from 'react';
import {
  CheckSquare,
  MessageSquare,
  QrCode,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

interface ProjectPreviewArtProps {
  variant: ProjectItem['previewVariant'];
  title: string;
  compact?: boolean;
}

interface PreviewImage {
  src: string;
  alt: string;
  title: string;
}

interface ImageSliderProps {
  images: PreviewImage[];
  compact?: boolean;
}

function ImageSlider({ images, compact = false }: ImageSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextSlide = () => {
    setActiveIndex((current) => (current + 1) % images.length);
  };

  const prevSlide = () => {
    setActiveIndex(
      (current) => (current - 1 + images.length) % images.length
    );
  };

  useEffect(() => {
    if (images.length <= 1) return;

    const interval = setInterval(nextSlide, 4000);
    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div className="relative h-full w-full overflow-hidden rounded-xl bg-slate-100 dark:bg-[#111827]">

      {/* Slider */}
      <div
        className="flex h-full transition-transform duration-700 ease-in-out"
        style={{
          transform: `translateX(-${activeIndex * 100}%)`,
        }}
      >
        {images.map((image) => (
          <div
            key={image.src}
            className={`flex w-full shrink-0 items-center justify-center p-3 ${
              compact ? 'h-48' : 'h-64 sm:h-80 md:h-96'
            }`}
          >
            <img
              src={image.src}
              alt={image.alt}
              className="h-full w-full rounded-lg object-contain"
              loading="lazy"
            />
          </div>
        ))}
      </div>

      {/* Image Title */}
      <div className="absolute left-1/2 top-3 -translate-x-1/2 rounded-full bg-slate-900/75 px-4 py-1.5 text-xs font-medium text-white backdrop-blur-sm">
        {images[activeIndex].title}
      </div>

      {/* Previous Button */}
      {images.length > 1 && (
        <button
          type="button"
          onClick={prevSlide}
          aria-label="Gambar sebelumnya"
          className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-slate-900/70 p-2.5 text-white shadow-lg transition hover:bg-sky-500"
        >
          <ChevronLeft size={20} />
        </button>
      )}

      {/* Next Button */}
      {images.length > 1 && (
        <button
          type="button"
          onClick={nextSlide}
          aria-label="Gambar selanjutnya"
          className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-slate-900/70 p-2.5 text-white shadow-lg transition hover:bg-sky-500"
        >
          <ChevronRight size={20} />
        </button>
      )}

      {/* Indicators */}
      <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
        {images.map((image, index) => (
          <button
            key={image.src}
            type="button"
            onClick={() => setActiveIndex(index)}
            aria-label={`Pilih gambar ${index + 1}`}
            className={`h-2 rounded-full transition-all duration-300 ${
              activeIndex === index
                ? 'w-7 bg-sky-500'
                : 'w-2 bg-white/70 hover:bg-white'
            }`}
          />
        ))}
      </div>

      {/* Counter */}
      <div className="absolute bottom-3 right-3 rounded-full bg-slate-900/70 px-3 py-1 text-xs text-white backdrop-blur-sm">
        {activeIndex + 1} / {images.length}
      </div>
    </div>
  );
}

export function ProjectPreviewArt({
  variant,
  title,
  compact = false,

}: ProjectPreviewArtProps) {
  const heightClass = compact ? 'h-48' : 'h-64';
  const wrapperClass = `relative flex ${heightClass} w-full items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-slate-100 p-4 dark:border-slate-800 dark:bg-[#0F172A]`;

      // Preview To-Do List
    if (variant === 'todo') {
      const todoImages: PreviewImage[] = [
        {
          src: '/assets/image/listUtama.jpeg',
          alt: 'Halaman To-Do List',
          title: 'Halaman Utama Mobile',
        },
        {
          src: '/assets/image/listTambah.jpeg',
          alt: 'Halaman Tambah Tugas',
          title: 'Tambah Tugas Mobile',
        },
        {
          src: '/assets/image/listDetail.jpeg',
          alt: 'Detail Tugas',
          title: 'Detail Tugas Mobile',
        },
        {
          src: '/assets/image/listUtamaWeb.png',
          alt: 'Halaman To-Do List',
          title: 'Halaman Utama Web',
        },
        {
          src: '/assets/image/listTambahWeb.png',
          alt: 'Halaman Tambah Tugas',
          title: 'Tambah Tugas Web',
        },
        {
          src: '/assets/image/listDetailWeb.png',
          alt: 'Detail Tugas',
          title: 'Detail Tugas Web',
        },
      ];

      return (
        <div
          aria-label={`Pratinjau antarmuka ${title}`}
          className={wrapperClass}
        >
          <ImageSlider images={todoImages} compact={compact} />
        </div>
      );
    }

  // Preview Laundry Sepatu
  if (variant === 'laundry') {
    const laundryImages: PreviewImage[] = [
      {
        src: '/assets/image/sepatuLogin.png',
        alt: 'Halaman Login SPK Laundry Sepatu',
        title: 'Halaman Login',
      },
      {
        src: '/assets/image/SepatuMenu.png',
        alt: 'Menu Utama SPK Laundry Sepatu',
        title: 'Menu Utama',
      },
      {
        src: '/assets/image/LaporanDataPenilaian.png',
        alt: 'Laporan Data Penilaian SPK Laundry Sepatu',
        title: 'Laporan Data Penilaian',
      },
    ];

    return (
      <div
        aria-label={`Pratinjau antarmuka ${title}`}
        className={wrapperClass}
      >
        <ImageSlider images={laundryImages} compact={compact} />
      </div>
    );
  }

  if (variant === 'warung') {
  const warungImages: PreviewImage[] = [
    {
      src: '/assets/image/Tampilan Awal.png',
      alt: 'Halaman Awal Warung Dayat',
      title: 'Halaman Awal',
    },
    {
      src: '/assets/image/Halaman Login.png',
      alt: 'Halaman Login',
      title: 'Halaman Login',
    },
    {
      src: '/assets/image/Halaman Register.png',
      alt: 'Halaman Register',
      title: 'Halaman Register',
    },
    {
        src: '/assets/image/Halaman Menu.png',
        alt: 'Halaman Menu Warung Dayat',
        title: 'Halaman Menu',
      },
      {
        src: '/assets/image/Detail Pesan.png',
        alt: 'Detail Pemesanan Warung Dayat',
        title: 'Detail Pemesanan',
      },
      {
        src: '/assets/image/Keranjang.png',
        alt: 'Halaman Keranjang Warung Dayat',
        title: 'Halaman Keranjang',
      },
      {
        src: '/assets/image/Halaman Pembayaran.png',
        alt: 'Halaman Pembayaran Warung Dayat',
        title: 'Halaman Pembayaran',
      },
      {
        src: '/assets/image/Profile Pengguna.png',
        alt: 'Profile Pengguna Warung Dayat',
        title: 'Halaman Profile Pengguna',
      },
      {
        src: '/assets/image/Halaman Informasi.png',
        alt: 'Halaman Informasi Warung Dayat',
        title: 'Halaman Informasi',
      },
  ];

  return (
    <div
      aria-label={`Pratinjau antarmuka ${title}`}
      className={wrapperClass}
    >
      <ImageSlider images={warungImages} compact={compact} />
    </div>
  );
}

  if (variant === 'calculator') {
  const calculatorImages: PreviewImage[] = [
    {
      src: '/assets/image/calculator2.png',
      alt: 'Halaman Utama Kalkulator',
      title: 'Halaman Utama',
    },
    {
      src: '/assets/image/calculatorInput.png',
      alt: 'Halaman Input Kalkulator',
      title: 'Input Angka',
    },
    {
      src: '/assets/image/calculator3.png',
      alt: 'Halaman Pengaturan Calculator',
      title: 'Pengaturan',
    },
  ];

  return (
    <div
      aria-label={`Pratinjau antarmuka ${title}`}
      className={wrapperClass}
    >
      <ImageSlider images={calculatorImages} compact={compact} />
    </div>
  );
 }

  // Preview Inventarisasi Barang Sekolah
  const inventoryImages: PreviewImage[] = [
    {
      src: '/assets/image/asetLogin.png',
      alt: 'Halaman Login Inventarisasi Barang Sekolah',
      title: 'Halaman Login',
    },
    {
      src: '/assets/image/asetMenu.png',
      alt: 'Menu Inventarisasi Barang Sekolah',
      title: 'Menu Utama',
    },
    {
      src: '/assets/image/LaporanKartuSiswa.png',
      alt: 'Laporan Kartu Siswa',
      title: 'Laporan Kartu Siswa',
    },
  ];

  return (
    <div
      aria-label={`Pratinjau antarmuka ${title}`}
      className={wrapperClass}
    >
      <ImageSlider images={inventoryImages} compact={compact} />
    </div>
  );
}