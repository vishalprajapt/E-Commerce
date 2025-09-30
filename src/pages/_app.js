import "@/styles/globals.css";
import Navbar from "@/component/Navbar/Navbar";
import Footer from "@/component/Footer/Footer";
import 'bootstrap/dist/css/bootstrap.min.css';

export default function App({ Component, pageProps }) {
  return (
    <>
    {/* <Navbar/> */}
    <Component {...pageProps} />
    {/* <Footer/> */}
    </>
  )
}
