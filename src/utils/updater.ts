// import dayjs from "dayjs";

// const commodities = [3, 4, 5, 6, 7, 8, 15, 18, 85];

// interface SilandaItem {
//   city_id: string;
//   name: string;
//   current_price: string;
//   date: string;
// }

// export async function updateHargaPangan(strapi: any) {
//   const today = dayjs().format("YYYY-MM-DD");
//   const yesterday = dayjs().subtract(1, "day").format("YYYY-MM-DD");

//   strapi.log.info(`Start update harga pangan (${yesterday} → ${today})`);

//   for (const id of commodities) {
//     try {
//       const res = await fetch(
//         "https://svc-silinda.jabarprov.go.id/api_v2/transaction/map_data_public",
//         {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify({
//             commodity_id: String(id),
//             start_date: yesterday, 
//             end_date: today,       
//             level: "eceran",
//           }),
//         }
//       );


//       const raw = (await res.json()) as
//         | SilandaItem[]
//         | { data?: SilandaItem[]; result?: SilandaItem[] };

//       const data: SilandaItem[] = Array.isArray(raw)
//         ? raw
//         : raw.data || raw.result || [];

//       const bekasi = data.find((d) => d.city_id === "12");

//       if (!bekasi) {
//         strapi.log.warn(
//           `Tidak ada data untuk commodity_id ${id} di city_id=12`
//         );
//         continue;
//       }

//       const harga = parseInt(bekasi.current_price, 10);
//       const tanggal = bekasi.date;

//       const existing = await strapi.db
//         .query("api::slider-harga-pangan.slider-harga-pangan")
//         .findOne({
//           where: { commodity_id: id },
//         });

//       if (existing) {
//         await strapi.db
//           .query("api::slider-harga-pangan.slider-harga-pangan")
//           .update({
//             where: { id: existing.id },
//             data: {
//               harga,
//               last_update: tanggal,
//               sumber: "Silanda Jabar",
            
//             },
//           });

//         strapi.log.info(
//           `Updated commodity ${id} → Rp${harga}`
//         );
//       } else {
//         strapi.log.info(`Skip commodity_id ${id}`);
//       }
//     } catch (err: any) {
//       strapi.log.error(`Error update commodity ${id}: ${err.message}`);
//     }
//   }

//   strapi.log.info("Finish update harga pangan");
// }
