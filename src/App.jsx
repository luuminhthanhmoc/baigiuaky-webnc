import banner from "./assets/banner.png";
import logo from "./assets/logo.png";
import bgMenu from "./assets/back_menu.png";
import img1 from "./assets/anh-cafe-1.png";
import img2 from "./assets/anh-cafe-2.png";
import img3 from "./assets/anh-cafe-3.png";
import img4 from "./assets/ca-phe-che-bien.jpg";
import img5 from "./assets/cafe-hien-nay.jpg";
function App() {
  return (
    <>
      {/* HEADER + MENU */}
      <header
        style={{
          backgroundImage: `url(${bgMenu})`,
          backgroundSize: "cover",
          padding: "15px 50px",
        }}
      >
        <div style={styles.header}>
          <img src={logo} style={styles.logo} />

          <ul style={styles.menu}>
            <li>TRANG CHỦ</li>
            <li>GIỚI THIỆU</li>
            <li>MENU</li>
            <li>LIÊN HỆ</li>
            <li> Đặt bàn </li>
          </ul>
        </div>
      </header>

      {/* BANNER */}
      <img src={banner} style={styles.banner} />

      {/* GIỚI THIỆU (2 CỘT) */}
      <section style={styles.about}>
        <div style={styles.aboutText}></div>

        <div>
          <img src={img1} style={styles.aboutImg} />
        </div>
        <div>
          <img src={img3} style={styles.aboutImg} />
        </div>
        <div>
          <img src={img2} style={styles.aboutImg} />
        </div>
      </section>

      {/* MENU */}
      <section style={styles.menuSection}>
        <h2>MENU </h2>

        <h3>cà phê sữa ...............25k Cà phê Expresso........35k </h3>
        <h3>cà phê muối ..............25k Cà phê mochaccino........35k </h3>
        <h3>cà phê sữa dừa ...........25k Cà phê cappuchino........35k </h3>
        <h3>cà phê sữa Sài Gòn .......25k Cà phê latte........35k </h3>
        <h3>
          cà phê đen ...............20k Cà phê cold Icecream
          Latte........40k{" "}
        </h3>
      </section>
      <h3> </h3>
      {/* FOOTER */}
      <footer style={styles.footer}>
        <p>© 2026 Cafe Website</p>
      </footer>
      <div>
        <img src={img5} style={styles.aboutImg} />
        <h4>Lưu Đức Quang - Minh Coffee</h4>
        <h5>Kết nối với chúng tôi </h5>
        <h6> chúng tôi mong muốn tạo nên hương vị  thức uống tuyệt vời nhất . Là điểm đến đầu tiên dành cho bạn  khi muốn thưởng thức trọn vẹn của tách coffee</h6>
        <h5> liên hệ </h5>
         47 Nguyễn Thiện Thuật - Quảng Ngãi </h5>
         <h5>hotline  : 0379056732 - 091425  2542</h5>
          <h5> Email : ldqminh.k24tt@kontum.udn.vn </h5>
          <h5> Facebook : Quản bạch  Dạ </h5>
      </div>
      <div>
        <img src={img4} style={styles.aboutImg} />
      </div>
      <h5> chính sách </h5>
      <h6> Trang Chủ </h6>
    </>
  );
}

const styles = {
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  logo: {
    height: "60px",
  },
  menu: {
    display: "flex",
    listStyle: "none",
    gap: "30px",
    color: "black",
    fontWeight: "bold",
  },
  banner: {
    width: "100%",
    height: "400px",
    objectFit: "cover",
  },
  about: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "50px",
    padding: "50px",
  },
  aboutText: {
    width: "40%",
  },
  aboutImg: {
    width: "300px",
    borderRadius: "10px",
  },
  menuSection: {
    textAlign: "center",
    padding: "50px",
    background: "#f5f5f5",
  },
  menuList: {
    display: "flex",
    justifyContent: "center",
    gap: "30px",
    marginTop: "30px",
  },
  card: {
    width: "200px",
  },
  img: {
    width: "100%",
    borderRadius: "10px",
  },
  footer: {
    background: "#3e2723",
    color: "white",
    textAlign: "center",
    padding: "20px",
  },
};

export default App;
