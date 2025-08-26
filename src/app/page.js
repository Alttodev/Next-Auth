import Banner from "./components/Banner";
import BookingComponent from "./components/booking/Booking";
import Card from "./components/HomePageCard";
import Product from "./components/Product";


export default function Home() {
  return (
    <div className="m-auto w-[85vw] max-w-[1440px]">
      {/* <Banner /> */}
      <Card />
      <Product />
      <BookingComponent/>
    </div>
  );
}
