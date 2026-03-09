import '../styles/global.css';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export const metadata = {
  title: 'MusicGear - Cửa hàng dụng cụ âm nhạc',
  description: 'Mua sắm nhạc cụ chất lượng cao tại MusicGear',
};

export default function RootLayout({ children }) {
  return (
    <html lang="vi">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
