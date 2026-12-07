import Link from "next/link";
import SoldCarCard, { type SoldCar } from "./SoldCarCard";
import { soldCars } from "./soldCars";
import { configured, supabase } from "../../lib/kz-db";

export const metadata = {
  title: "Sold Cars in Muscat | K&Z ELITE BUSINESS",
  description: "Explore vehicles successfully sold through K&Z ELITE BUSINESS in Muscat, Oman.",
  alternates: { canonical: "/sold-cars" },
};

type DbCar = {
  title: string; year: number; mileage: string; specs: string;
  location: string; description: string; images: string[];
  cover_zoom: number | null; cover_x: number | null; cover_y: number | null;
};

async function dashboardSoldCars(): Promise<SoldCar[] | null> {
  if (!configured()) return null;
  try {
    const response = await supabase("/rest/v1/kz_cars?select=title,year,mileage,specs,location,description,images,cover_zoom,cover_x,cover_y&status=eq.sold&order=updated_at.desc&limit=100", {}, true);
    if (!response.ok) return null;
    const data: unknown = await response.json();
    if (!Array.isArray(data)) return null;
    return (data as DbCar[]).filter(car=>Array.isArray(car.images) && car.images.length>0).map(car=>({
      name: car.title,
      year: String(car.year),
      images: car.images,
      cover_zoom: car.cover_zoom ?? 100, cover_x: car.cover_x, cover_y: car.cover_y,
      imageAlt: car.title+" successfully sold by K&Z ELITE BUSINESS",
      details: soldCars.find(old => old.name === car.title && old.year === String(car.year)) ? [car.specs, car.mileage, car.location].filter(Boolean).flatMap(value => value.split(" • ")) : [car.mileage, car.location].filter(Boolean),
      summary: car.description?.trim() || car.specs?.trim() || "Successfully sold by K&Z ELITE BUSINESS in Muscat.",
    }));
  } catch { return null; }
}

export default async function SoldCarsPage() {
  const result = await dashboardSoldCars();
  const dashboard = result ?? [];
  const existingPhotos = new Set(dashboard.flatMap(car => car.images));
  const historical = soldCars.filter(car => !car.images.some(photo => existingPhotos.has(photo)) && !dashboard.some(item => item.name === car.name && item.year === car.year));
  const all = [...dashboard, ...historical];
  return <main>
    <section className="page-hero sold-page-hero">
      <div className="container">
        <div className="eyebrow">OUR SALES RECORD</div>
        <h1>Our <span className="gold">Sold Vehicles</span></h1>
        <p className="lead">Explore vehicles sold with K&Z ELITE BUSINESS. Genuine deals, lasting relationships.</p>
        <div className="actions">
          <Link className="btn btn-primary" href="/cars">Browse Available Cars</Link>
          <Link className="btn btn-secondary" href="/sell-your-car">Sell Your Car</Link>
        </div>
      </div>
    </section>
    <section className="section" aria-label="Sold cars collection">
      <div className="container">
        <div className="eyebrow">K&Z ELITE BUSINESS</div>
        <h2 className="kz-sold-group-title">Sold Vehicle Collection</h2>
        <p>{all.length} cars showcased</p>
        {result === null && <p role="status">Showing our historical collection. Recent sold vehicles are temporarily unavailable.</p>}
        <div className="kz-sold-grid">{all.map((car,i)=><SoldCarCard key={car.name+car.year+i} car={car} />)}</div>
      </div>
    </section>
  </main>;
}
