import React from "react";
import { Facebook, Instagram, Twitter } from "lucide-react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import iconUrl from "leaflet/dist/images/marker-icon.png";
import iconShadow from "leaflet/dist/images/marker-shadow.png";

const DefaultIcon = L.icon({
  iconUrl,
  shadowUrl: iconShadow,
});
L.Marker.prototype.options.icon = DefaultIcon;

const Footer: React.FC = () => {
  const latitude = 37.75;
  const longitude = -122.433;

  const links = [
    { name: "About Us", href: "#" },
    { name: "Privacy Policy", href: "#" },
    { name: "Our Mission", href: "#" },
    { name: "Our Team", href: "#" },
  ];

  return (
    <footer className="bg-[#0D65D9] text-white">
      <div className="mx-auto max-w-7xl px-6 py-16 grid gap-12 lg:grid-cols-3 max-[545px]:grid-cols-1 max-[545px]:py-10 max-[545px]:gap-6">
        <div>
          <h2 className="text-3xl font-bold max-[545px]:text-2xl">E-sheba</h2>
          <p className="mt-6 leading-relaxed text-white/90 max-[545px]:text-sm">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nec risus
            feugiat lectus risus sed ullamcorper. Auctor semper fermentum
            volutpat integer vel. In rhoncus elementum nunc, malesuada mi sed.
            Nibh est sit lobortis id semper.
          </p>
          <div className="mt-6 flex items-center gap-4 max-[545px]:gap-3">
            <a
              href="#"
              aria-label="Facebook"
              className="rounded-full p-2 ring-1 ring-white/20 hover:bg-white/10 transition max-[545px]:p-1"
            >
              <Facebook className="w-5 h-5 max-[545px]:w-4 max-[545px]:h-4" />
            </a>
            <a
              href="#"
              aria-label="Instagram"
              className="rounded-full p-2 ring-1 ring-white/20 hover:bg-white/10 transition max-[545px]:p-1"
            >
              <Instagram className="w-5 h-5 max-[545px]:w-4 max-[545px]:h-4" />
            </a>
            <a
              href="#"
              aria-label="Twitter"
              className="rounded-full p-2 ring-1 ring-white/20 hover:bg-white/10 transition max-[545px]:p-1"
            >
              <Twitter className="w-5 h-5 max-[545px]:w-4 max-[545px]:h-4" />
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-2xl font-semibold max-[545px]:text-xl">Useful Links</h3>
          <ul className="mt-6 space-y-4 max-[545px]:mt-4 max-[545px]:space-y-2">
            {links.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  className="text-white/90 hover:underline underline-offset-4 max-[545px]:text-sm"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-2xl font-semibold max-[545px]:text-xl">Address</h3>
          <div className="mt-6 h-48 w-full rounded-2xl overflow-hidden max-[545px]:h-36">
            <MapContainer
              center={[latitude, longitude] as [number, number]}
              zoom={13}
              scrollWheelZoom={false}
              className="h-full w-full"
            >
              <TileLayer
                attribution={
                  '&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a>'
                }
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              <Marker position={[latitude, longitude] as [number, number]}>
                <Popup>Noe Valley, San Francisco</Popup>
              </Marker>
            </MapContainer>
          </div>
        </div>
      </div>

      <div className="border-t border-white/20"></div>
      <div className="text-center py-4 text-sm text-white/80 max-[545px]:text-xs">
        © {new Date().getFullYear()} All Rights Reserved
      </div>
    </footer>
  );
};

export default Footer;
