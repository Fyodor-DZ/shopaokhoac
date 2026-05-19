import Image from "next/image";
import Link from "next/link";
import Header from "../../component/header/header";
import Footer from "../../component/footer/footer";
import { products } from "../../data"; // Dùng data từ file ngoài
import styles from "./productDetail.module.css"; // Đổi tên cho đúng file CSS

// src/app/san-pham/[id]/page.js

// ... các phần import giữ nguyên

export default async function ProductDetail({ params }) {
  const { id } = await params;
  const product = products.find((p) => p.id === Number(id));

  if (!product) {
    return (
      <div style={{ padding: "40px", textAlign: "center" }}>
        <h1>Không tìm thấy sản phẩm!</h1>
        <Link href="/">Quay lại trang chủ</Link>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <Header />
      <main className={styles.main}>
        <div className={styles.productWrapper}>
          <div className={styles.imageSection}>
            <Image 
              src={product.image} 
              alt={product.name} 
              width={500} 
              height={500}
              style={{ objectFit: "contain" }}
            />
          </div>
          <div className={styles.infoSection}>
            <h1 className={styles.title}>{product.name}</h1>
            <p className={styles.price}>{product.price}</p>
            
            {/* PHẦN THÔNG TIN CHI TIẾT MỚI THÊM */}
            <div className={styles.description}>
              <h3>Mô tả sản phẩm</h3>
              <p> -Áo khoác là trang phục thiết yếu, đa dạng kiểu dáng từ Jacket (thể thao, năng động) đến Overcoat (dạ, lông thú sang trọng). Sản phẩm được thiết kế từ nhiều chất liệu như 1 lớp, 2 lớp, 3 lớp seamseal (chống thấm) hoặc bông/lông vũ (giữ nhiệt), phù hợp cho cả nhu cầu thời trang và chức năng bảo vệ.</p>
              <p>{product.description}</p>
            </div>

            <div className={styles.details}>
              <h3>Đặc điểm nổi bật</h3>
              <p>Tạo phong cách thời trang đa dạng:Cá tính & Bụi bặm: Áo khoác dài/dáng rộng kết hợp quần jean rách, tạo sự phóng khoáng.Thanh lịch & Nữ tính: Áo khoác len dáng rộng kết hợp chân váy, phù hợp cho mùa đông.Sang trọng & Hiện đại: Áo khoác da kết hợp phụ kiện đơn giản, tôn nét tinh tế.</p>
              <ul>
                {product.details?.map((detail, index) => (
                  <li key={index}>{detail}</li>
                ))}
              </ul>
            </div>
            {/* ------------------------------- */}

            <button className={styles.buyNowBtn}>MUA NGAY</button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}