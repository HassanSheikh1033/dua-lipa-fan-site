// "use client"
// import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet"
// import L from "leaflet"
// import "leaflet/dist/leaflet.css"

// // ✅ If you have tour images in /public
// // Example: /public/nyc.jpg, /public/london.jpg
// const nycImage = "../../assets/nyc.jpg"
// const londonImage = "../../assets/london.jpg"

// // ✅ Custom marker icons (use images from /public)
// const nycIcon = new L.Icon({
//   iconUrl: "../../assets/nyc.jpg", // put your custom marker in /public
//   iconSize: [40, 40],
//   iconAnchor: [20, 40],
//   popupAnchor: [0, -40],
// })

// const londonIcon = new L.Icon({
//   iconUrl: "../../assets/london.jpg",
//   iconSize: [40, 40],
//   iconAnchor: [20, 40],
//   popupAnchor: [0, -40],
// })

// export default function ToursSection() {
//   return (
//     <section id="tours" className="py-20 px-4 bg-muted animate-on-scroll">
//       <div className="max-w-6xl mx-auto">
//         <h2 className="text-5xl font-bold text-center mb-16 text-gradient">World Tours</h2>

//         <div className="relative h-[500px] w-full rounded-2xl overflow-hidden shadow-xl">
//           <MapContainer
//             center={[20, 0]}
//             zoom={2}
//             className="h-full w-full"
//             scrollWheelZoom={false}
//           >
//             <TileLayer
//               url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
//               attribution="&copy; OpenStreetMap contributors"
//             />

//             {/* New York Marker */}
//             <Marker position={[40.7128, -74.0060]} icon={nycIcon}>
//               <Popup>
//                 <div className="text-center">
//                   <img
//                     src={nycImage}
//                     alt="NYC Tour"
//                     className="w-40 h-28 rounded-lg mb-2 object-cover"
//                   />
//                   <p className="font-bold">New York City – Radical Optimism Tour</p>
//                 </div>
//               </Popup>
//             </Marker>

//             {/* London Marker */}
//             <Marker position={[51.5074, -0.1278]} icon={londonIcon}>
//               <Popup>
//                 <div className="text-center">
//                   <img
//                     src={londonImage}
//                     alt="London Tour"
//                     className="w-40 h-28 rounded-lg mb-2 object-cover"
//                   />
//                   <p className="font-bold">London – Radical Optimism Tour</p>
//                 </div>
//               </Popup>
//             </Marker>
//           </MapContainer>
//         </div>
//       </div>
//     </section>
//   )
// }
