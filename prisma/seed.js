const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  // Categories
  const categories = [
    { name: 'Đàn Guitar', slug: 'dan-guitar' },
    { name: 'Đàn Piano & Keyboard', slug: 'dan-piano-keyboard' },
    { name: 'Trống & Bộ gõ', slug: 'trong-bo-go' },
    { name: 'Nhạc cụ thổi', slug: 'nhac-cu-thoi' },
    { name: 'Amply & Loa', slug: 'amply-loa' },
    { name: 'Phụ kiện âm nhạc', slug: 'phu-kien-am-nhac' },
  ];

  for (const cat of categories) {
    await prisma.category.upsert({
      where: { slug: cat.slug },
      update: {},
      create: cat,
    });
  }

  const allCats = await prisma.category.findMany();
  const catMap = {};
  for (const c of allCats) catMap[c.slug] = c.id;

  // Products
  const products = [
    { name: 'Guitar Acoustic Yamaha F310', slug: 'guitar-acoustic-yamaha-f310', description: 'Guitar acoustic cỡ lớn với âm thanh ấm áp, thân gỗ spruce top, phù hợp người mới bắt đầu.', price: 2500000, stock: 15, imageUrl: 'https://placehold.co/400x300?text=Guitar+F310', categoryId: catMap['dan-guitar'] },
    { name: 'Guitar Điện Fender Stratocaster', slug: 'guitar-dien-fender-stratocaster', description: 'Guitar điện huyền thoại với 3 pickup single-coil, neck maple, thân alder.', price: 15000000, stock: 8, imageUrl: 'https://placehold.co/400x300?text=Fender+Strat', categoryId: catMap['dan-guitar'] },
    { name: 'Guitar Classic Tây Ban Nha', slug: 'guitar-classic-tay-ban-nha', description: 'Guitar classic dây nylon, âm thanh nhẹ nhàng, phù hợp nhạc cổ điển và flamenco.', price: 1800000, stock: 20, imageUrl: 'https://placehold.co/400x300?text=Classic+Guitar', categoryId: catMap['dan-guitar'] },
    { name: 'Guitar Bass Ibanez GSR200', slug: 'guitar-bass-ibanez-gsr200', description: 'Guitar bass 4 dây với thân mahogany, pickup dynamix P + J, âm thanh mạnh mẽ.', price: 5500000, stock: 10, imageUrl: 'https://placehold.co/400x300?text=Bass+Guitar', categoryId: catMap['dan-guitar'] },
    { name: 'Keyboard Casio CT-X700', slug: 'keyboard-casio-ct-x700', description: 'Keyboard 61 phím với 600 âm sắc, 200 điệu nhạc, lý tưởng cho người mới học.', price: 3200000, stock: 12, imageUrl: 'https://placehold.co/400x300?text=Casio+CT-X700', categoryId: catMap['dan-piano-keyboard'] },
    { name: 'Piano Điện Roland FP-30X', slug: 'piano-dien-roland-fp-30x', description: 'Piano điện 88 phím weighted, âm thanh SuperNATURAL, thiết kế di động tiện lợi.', price: 18000000, stock: 5, imageUrl: 'https://placehold.co/400x300?text=Roland+FP30X', categoryId: catMap['dan-piano-keyboard'] },
    { name: 'Keyboard Yamaha PSR-E373', slug: 'keyboard-yamaha-psr-e373', description: 'Keyboard 61 phím Yamaha với 622 giọng nhạc cụ, 205 điệu, kết nối USB.', price: 4500000, stock: 9, imageUrl: 'https://placehold.co/400x300?text=Yamaha+PSR-E373', categoryId: catMap['dan-piano-keyboard'] },
    { name: 'Bộ Trống Acoustic Pearl Export', slug: 'bo-trong-acoustic-pearl-export', description: 'Bộ trống 5 chiếc với cymbal pack, shell maple, hoàn hảo cho band nhạc.', price: 22000000, stock: 4, imageUrl: 'https://placehold.co/400x300?text=Pearl+Drums', categoryId: catMap['trong-bo-go'] },
    { name: 'Trống Điện Alesis Nitro Mesh', slug: 'trong-dien-alesis-nitro-mesh', description: 'Bộ trống điện 8 tấm, mặt lưới êm, kết nối MIDI, phù hợp luyện tập ở nhà.', price: 8500000, stock: 7, imageUrl: 'https://placehold.co/400x300?text=Alesis+Nitro', categoryId: catMap['trong-bo-go'] },
    { name: 'Cajon Gỗ Mango', slug: 'cajon-go-mango', description: 'Cajon thủ công từ gỗ mango, âm thanh sâu lắng, kèm dây đeo.', price: 1200000, stock: 25, imageUrl: 'https://placehold.co/400x300?text=Cajon+Mango', categoryId: catMap['trong-bo-go'] },
    { name: 'Saxophone Alto Yamaha YAS-280', slug: 'saxophone-alto-yamaha-yas-280', description: 'Saxophone alto dòng student của Yamaha, thân đồng vàng, dễ thổi.', price: 28000000, stock: 3, imageUrl: 'https://placehold.co/400x300?text=Yamaha+Sax', categoryId: catMap['nhac-cu-thoi'] },
    { name: 'Kèn Trumpet Yamaha YTR-2330', slug: 'ken-trumpet-yamaha-ytr-2330', description: 'Trumpet học sinh chuẩn Bb, thân vàng đồng, van bằng thép không gỉ.', price: 12000000, stock: 6, imageUrl: 'https://placehold.co/400x300?text=Trumpet', categoryId: catMap['nhac-cu-thoi'] },
    { name: 'Sáo Trúc Việt Nam', slug: 'sao-truc-viet-nam', description: 'Sáo trúc handmade từ tre già, giọng trong sáng, nhiều tone từ C đến G.', price: 250000, stock: 50, imageUrl: 'https://placehold.co/400x300?text=Sao+Truc', categoryId: catMap['nhac-cu-thoi'] },
    { name: 'Amply Guitar Fender Frontman 10G', slug: 'amply-guitar-fender-frontman-10g', description: 'Amply combo 10W nhỏ gọn, clean & overdrive, lý tưởng luyện tập ở nhà.', price: 2200000, stock: 14, imageUrl: 'https://placehold.co/400x300?text=Fender+Amp', categoryId: catMap['amply-loa'] },
    { name: 'Amply Marshall MG15GFX', slug: 'amply-marshall-mg15gfx', description: 'Amply 15W với 4 kênh âm thanh, hiệu ứng built-in, thiết kế Marshall classic.', price: 4800000, stock: 8, imageUrl: 'https://placehold.co/400x300?text=Marshall+MG15', categoryId: catMap['amply-loa'] },
    { name: 'Loa Bluetooth JBL Flip 6', slug: 'loa-bluetooth-jbl-flip-6', description: 'Loa bluetooth chống nước IP67, bass mạnh, pin 12 giờ, thiết kế compact.', price: 2900000, stock: 20, imageUrl: 'https://placehold.co/400x300?text=JBL+Flip6', categoryId: catMap['amply-loa'] },
    { name: 'Dây Đàn Guitar Acoustic D\'Addario EJ16', slug: 'day-dan-guitar-acoustic-daddario-ej16', description: 'Bộ dây guitar acoustic phosphor bronze, gauge 12-53, âm thanh sáng ấm.', price: 120000, stock: 100, imageUrl: 'https://placehold.co/400x300?text=Guitar+Strings', categoryId: catMap['phu-kien-am-nhac'] },
    { name: 'Capo Guitar Kyser Quick-Change', slug: 'capo-guitar-kyser-quick-change', description: 'Capo cứng cáp, thay đổi nhanh bằng một tay, phù hợp guitar acoustic & điện.', price: 350000, stock: 60, imageUrl: 'https://placehold.co/400x300?text=Capo+Kyser', categoryId: catMap['phu-kien-am-nhac'] },
    { name: 'Pick Guitar Dunlop Tortex 0.73mm', slug: 'pick-guitar-dunlop-tortex-073', description: 'Hộp 72 pick màu vàng 0.73mm, chất liệu Tortex bền bỉ, grip tốt.', price: 180000, stock: 80, imageUrl: 'https://placehold.co/400x300?text=Dunlop+Pick', categoryId: catMap['phu-kien-am-nhac'] },
    { name: 'Tuner Kẹp Snark SN5X', slug: 'tuner-kep-snark-sn5x', description: 'Tuner kẹp cho guitar, ukulele, violin, màn hình xoay 360°, nhạy cảm cao.', price: 200000, stock: 70, imageUrl: 'https://placehold.co/400x300?text=Snark+Tuner', categoryId: catMap['phu-kien-am-nhac'] },
  ];

  for (const p of products) {
    await prisma.product.upsert({
      where: { slug: p.slug },
      update: {},
      create: p,
    });
  }

  // Admin user
  const adminHash = await bcrypt.hash('Admin123', 10);
  await prisma.user.upsert({
    where: { email: 'admin@musicgear.local' },
    update: {},
    create: {
      name: 'Admin',
      email: 'admin@musicgear.local',
      passwordHash: adminHash,
      role: 'ADMIN',
    },
  });

  // Regular user
  const userHash = await bcrypt.hash('User123', 10);
  await prisma.user.upsert({
    where: { email: 'user@musicgear.local' },
    update: {},
    create: {
      name: 'Người dùng',
      email: 'user@musicgear.local',
      passwordHash: userHash,
      role: 'USER',
    },
  });

  console.log('Seed completed!');
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });
