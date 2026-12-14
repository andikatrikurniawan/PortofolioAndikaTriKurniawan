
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
            className={`flex h-full w-full shrink-0 items-center justify-center ${
              compact ? 'p-2.5 pt-10 pb-8 sm:p-3 sm:pt-10 sm:pb-8' : 'p-3 pt-11 pb-9 sm:p-4 sm:pt-12 sm:pb-10'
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
      <div className="absolute left-1/2 top-2.5 max-w-[calc(100%-1.5rem)] -translate-x-1/2 truncate rounded-full bg-slate-900/80 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-sm sm:top-3 sm:px-4 sm:py-1.5 sm:text-xs">
        {images[activeIndex].title}
      </div>

      {/* Previous Button */}
      {images.length > 1 && (
        <button
          type="button"
          onClick={prevSlide}
          aria-label="Gambar sebelumnya"
          className="absolute left-2 top-1/2 z-10 -translate-y-1/2 rounded-full bg-slate-900/70 p-1.5 text-white shadow-lg transition hover:bg-sky-500 sm:left-3 sm:p-2"
        >
          <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" />
        </button>
      )}

      {/* Next Button */}
      {images.length > 1 && (
        <button
          type="button"
          onClick={nextSlide}
          aria-label="Gambar selanjutnya"
          className="absolute right-2 top-1/2 z-10 -translate-y-1/2 rounded-full bg-slate-900/70 p-1.5 text-white shadow-lg transition hover:bg-sky-500 sm:right-3 sm:p-2"
        >
          <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" />
        </button>
      )}

      {/* Indicators */}
      <div className="absolute bottom-2.5 left-3 z-10 flex items-center gap-1.5 sm:bottom-3 sm:left-1/2 sm:-translate-x-1/2">
        {images.map((image, index) => (
          <button
            key={image.src}
            type="button"
            onClick={() => setActiveIndex(index)}
            aria-label={`Pilih gambar ${index + 1}`}
            className={`h-1.5 rounded-full transition-all duration-300 sm:h-2 ${
              activeIndex === index
                ? 'w-5 bg-sky-500 sm:w-7'
                : 'w-1.5 bg-slate-400/70 hover:bg-white dark:bg-white/60 sm:w-2'
            }`}
          />
        ))}
      </div>

      {/* Counter */}
      <div className="absolute bottom-2 right-2.5 z-10 rounded-full bg-slate-900/75 px-2.5 py-0.5 text-[11px] font-medium tabular-nums text-white backdrop-blur-sm sm:bottom-3 sm:right-3 sm:px-3 sm:py-1 sm:text-xs">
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
  const heightClass = compact ? 'h-48 sm:h-52' : 'h-56 sm:h-72 md:h-80';
  const wrapperClass = `relative flex ${heightClass} w-full items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-[#0F172A]`;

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