const imageUrl = (name) => new URL(`../../../assets/img/${name}`, import.meta.url).href;

export const images = {
  logo: imageUrl('Logo Learn IT.png'),
  laptop: imageUrl('LAPTOP.png'),
  a: imageUrl('a.jpeg'),
  b: imageUrl('b.jpeg'),
  c: imageUrl('c.jpeg'),
  d: imageUrl('d.jpeg'),
  e: imageUrl('e.png'),
  f: imageUrl('f.jpeg')
};

export const learningPaths = [
  {
    id: 'algoritma',
    title: 'Algoritma & Pemrograman',
    desc: 'Mempelajari logika, alur, dan dasar pembuatan program.',
    image: images.f
  },
  {
    id: 'website',
    title: 'Pengembangan Website',
    desc: 'Membuat dan mendesain aplikasi berbasis web dan mobile.',
    image: images.a
  },
  {
    id: 'uiux',
    title: 'Desain UI/UX',
    desc: 'Memahami interaksi pengguna dan desain antarmuka.',
    image: images.c
  },
  {
    id: 'ai',
    title: 'Kecerdasan Buatan',
    desc: 'Mengenal AI dan teknik pengolahan serta analisis data.',
    image: images.d
  },
  {
    id: 'mobile',
    title: 'Pemrograman Mobile',
    desc: 'Membuat aplikasi mobile dan memahami ekosistem perangkat bergerak.',
    image: images.b
  },
  {
    id: 'backend',
    title: 'Back End Development',
    desc: 'Menghubungkan server, database, dan API agar aplikasi berjalan lancar.',
    image: images.e
  }
];

export const fields = [
  ['Pengembangan Website', images.f],
  ['Kecerdasan Buatan', images.d],
  ['UI / UX', images.c],
  ['Mobile Programming', images.b],
  ['Pemrograman', images.a]
];

export const defaultDiscussions = [];
