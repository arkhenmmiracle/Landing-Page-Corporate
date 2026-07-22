"use strict";
(() => {
  // ../../sites/wgs-corporate-landing/public/landing/project-data.js
  var PROJECTS = [
    {
      id: "mixer-fleet-05",
      customer: "Pelanggan A",
      dummy: true,
      category: "Concrete Mixer Truck",
      title: "Production of 5 Concrete Mixer Truck Units",
      summary: "Manufacturing and installation of complete mixer bodies for a ready-mix fleet.",
      quantity: "5 units",
      model: "WM700",
      capacity: "7 m\xB3",
      year: "2026",
      location: "West Java",
      status: "Completed",
      image: "assets/hero-truck.png",
      scope: ["Engineering review and chassis matching", "Mixer drum and subframe fabrication", "Hydraulic system installation", "Painting and customer branding", "Performance testing and unit handover"],
      timeline: [["01", "Requirement review"], ["02", "Engineering approval"], ["03", "Fabrication & assembly"], ["04", "Inspection & delivery"]]
    },
    {
      id: "hiblow-fleet-03",
      customer: "Pelanggan B",
      dummy: true,
      category: "Hi-Blow Truck",
      title: "Production of 3 Bulk Tank Units",
      summary: "Fabrication of pneumatic bulk tanks configured for cement transportation operations.",
      quantity: "3 units",
      model: "HB35",
      capacity: "35 m\xB3",
      year: "2026",
      location: "Central Java",
      status: "In Production",
      image: "assets/products-lineup.png",
      scope: ["Tank design confirmation", "Pressure vessel fabrication", "Pneumatic piping installation", "Chassis integration", "Leak and operational testing"],
      timeline: [["01", "Technical briefing"], ["02", "Tank fabrication"], ["03", "System integration"], ["04", "Final testing"]]
    },
    {
      id: "batching-plant-01",
      customer: "Pelanggan C",
      dummy: true,
      category: "Batching Plant",
      title: "Manufacture of 1 Modular Batching Plant",
      summary: "A modular concrete-production system prepared around the customer\u2019s target output.",
      quantity: "1 unit",
      model: "WBP120",
      capacity: "120 m\xB3/hour",
      year: "2025",
      location: "East Java",
      status: "Delivered",
      image: "assets/factory.png",
      scope: ["Layout and capacity planning", "Module and silo fabrication", "Control system integration", "Factory acceptance testing", "Installation support"],
      timeline: [["01", "Site requirement"], ["02", "Detailed engineering"], ["03", "Module production"], ["04", "Handover support"]]
    },
    {
      id: "concrete-pump-02",
      customer: "Pelanggan D",
      dummy: true,
      category: "Concrete Pump",
      title: "Production of 2 Concrete Pump Units",
      summary: "Truck-mounted concrete pump units assembled and tested for fleet deployment.",
      quantity: "2 units",
      model: "WP60",
      capacity: "60 m boom",
      year: "2025",
      location: "Jakarta",
      status: "Completed",
      image: "assets/products-lineup.png",
      scope: ["Chassis and pump configuration", "Superstructure fabrication", "Hydraulic and boom assembly", "Safety-system verification", "Function test and handover"],
      timeline: [["01", "Configuration"], ["02", "Fabrication"], ["03", "Assembly"], ["04", "Commissioning"]]
    },
    {
      id: "mixer-fleet-08",
      customer: "Pelanggan E",
      dummy: true,
      category: "Concrete Mixer Truck",
      title: "Production of 8 Mixer Bodies",
      summary: "A multi-unit mixer body order produced to one approved fleet specification.",
      quantity: "8 units",
      model: "WM700",
      capacity: "7 m\xB3",
      year: "2025",
      location: "Banten",
      status: "Delivered",
      image: "assets/hero-truck.png",
      scope: ["Prototype configuration approval", "Batch material preparation", "Parallel unit fabrication", "Fleet colour and logo application", "Final inspection and staged delivery"],
      timeline: [["01", "Prototype approval"], ["02", "Batch production"], ["03", "Quality inspection"], ["04", "Staged delivery"]]
    },
    {
      id: "hiblow-fleet-05",
      customer: "Pelanggan F",
      dummy: true,
      category: "Hi-Blow Truck",
      title: "Production of 5 Hi-Blow Tank Units",
      summary: "Bulk tanker production with customer-specific discharge and branding requirements.",
      quantity: "5 units",
      model: "HB35",
      capacity: "35 m\xB3",
      year: "2024",
      location: "South Sulawesi",
      status: "Completed",
      image: "assets/factory.png",
      scope: ["Operating requirement review", "Tank and frame production", "Pneumatic equipment installation", "Customer livery application", "Pressure and discharge testing"],
      timeline: [["01", "Requirement freeze"], ["02", "Production"], ["03", "System testing"], ["04", "Handover"]]
    }
  ];

  // ../../sites/wgs-corporate-landing/public/landing/i18n.js
  var translations = {
    "Skip to content": "Lewati ke konten",
    "Home": "Beranda",
    "About": "Tentang",
    "About Us": "Tentang Kami",
    "Products": "Produk",
    "Services": "Layanan",
    "Projects": "Proyek",
    "News": "Berita",
    "Contact": "Kontak",
    "Company": "Perusahaan",
    "Careers": "Karier",
    "Choose a product": "Pilih produk",
    "Engineered solutions for demanding operations.": "Solusi rekayasa untuk operasional berat.",
    "Product Range": "Rangkaian Produk",
    "Bulk pneumatic transport": "Transportasi pneumatik curah",
    "Modular \xB7 Stationary": "Modular \xB7 Stasioner",
    "Truck-mounted solution": "Solusi terpasang pada truk",
    "Request a Quote": "Minta Penawaran",
    "Request a Quotation": "Minta Penawaran",
    "Request this configuration": "Minta konfigurasi ini",
    "Continue to WhatsApp \u2192": "Lanjutkan ke WhatsApp \u2192",
    "Talk to Our Team": "Hubungi Tim Kami",
    "Talk to Our Team \u2192": "Hubungi Tim Kami \u2192",
    "Explore products \u2192": "Jelajahi produk \u2192",
    "Explore product \u2192": "Lihat produk \u2192",
    "View all projects": "Lihat semua proyek",
    "View all news": "Lihat semua berita",
    "Read more \u2192": "Baca selengkapnya \u2192",
    "Open directions \u2197": "Buka petunjuk arah \u2197",
    "Open in Google Maps \u2192": "Buka di Google Maps \u2192",
    "Prefer email? Send quotation by email \u2197": "Lebih suka email? Kirim penawaran melalui email \u2197",
    "Indonesian Heavy Equipment Manufacturer": "Produsen Alat Berat Indonesia",
    "Engineering reliable": "Rekayasa solusi andal",
    "solutions": "solusi",
    "since 1962.": "sejak 1962.",
    "Built for performance. Engineered for demanding operations. Trusted across Indonesia.": "Dibangun untuk performa. Direkayasa bagi operasi berat. Dipercaya di seluruh Indonesia.",
    "Explore Our Products": "Jelajahi Produk Kami",
    "Scroll to explore": "Gulir untuk menjelajah",
    "We Give Solutions": "Kami Memberi Solusi",
    "Years of Experience": "Tahun Pengalaman",
    "Nationwide Support": "Dukungan Nasional",
    "Custom Engineering": "Rekayasa Khusus",
    "Reliable After-Sales": "Purnajual Andal",
    "About WGS": "Tentang WGS",
    "Built on experience.": "Dibangun dari pengalaman.",
    "Driven by solutions.": "Digerakkan oleh solusi.",
    "Discover our story": "Temukan perjalanan kami",
    "Integrated manufacturing": "Manufaktur terintegrasi",
    "Engineered and built in Indonesia": "Direkayasa dan dibuat di Indonesia",
    "Our Products": "Produk Kami",
    "Equipment built": "Peralatan yang dibuat",
    "to perform.": "untuk berkinerja.",
    "Product range": "Rangkaian produk",
    "Purpose-built for Indonesia": "Dibuat khusus untuk Indonesia",
    "Concrete Equipment": "Peralatan Beton",
    "Bulk Transportation": "Transportasi Material Curah",
    "Concrete Production": "Produksi Beton",
    "Concrete Placement": "Penempatan Beton",
    "Concrete Mixer": "Mixer Beton",
    "Concrete Mixer Truck": "Truk Mixer Beton",
    "Hi-Blow Truck": "Truk Hi-Blow",
    "Concrete Pump": "Pompa Beton",
    "Custom configuration": "Konfigurasi khusus",
    "Custom capacity": "Kapasitas khusus",
    "Modular system": "Sistem modular",
    "Accurate weighing": "Penimbangan akurat",
    "Operational support": "Dukungan operasional",
    "Truck mounted": "Terpasang pada truk",
    "Reliable hydraulics": "Hidraulik andal",
    "Multiple boom options": "Beragam pilihan boom",
    "Our Capabilities": "Kemampuan Kami",
    "End-to-end support.": "Dukungan menyeluruh.",
    "One accountable team.": "Satu tim yang bertanggung jawab.",
    "Discuss your requirements": "Diskusikan kebutuhan Anda",
    "Design & Engineering": "Desain & Rekayasa",
    "Manufacturing": "Manufaktur",
    "Spare Parts": "Suku Cadang",
    "Maintenance & Support": "Perawatan & Dukungan",
    "Selected Projects": "Proyek Pilihan",
    "Solutions at work.": "Solusi dalam penerapan.",
    "Quality Assurance": "Jaminan Kualitas",
    "Precision in": "Presisi dalam",
    "every build.": "setiap produksi.",
    "Every unit passes structured checkpoints before delivery.": "Setiap unit melewati pemeriksaan terstruktur sebelum pengiriman.",
    "Raw material inspection": "Pemeriksaan bahan baku",
    "In-process inspection": "Pemeriksaan selama proses",
    "NDT & welding inspection": "Pemeriksaan NDT & pengelasan",
    "Final assembly inspection": "Pemeriksaan perakitan akhir",
    "Performance testing": "Pengujian performa",
    "Trusted by Industry Leaders": "Dipercaya Pemimpin Industri",
    "Latest Insights": "Informasi Terbaru",
    "News & updates.": "Berita & pembaruan.",
    "Start a Conversation": "Mulai Percakapan",
    "Let\u2019s build the right solution": "Mari bangun solusi yang tepat",
    "for your operation.": "untuk operasional Anda.",
    "All rights reserved.": "Hak cipta dilindungi.",
    "WGS Product Range": "Rangkaian Produk WGS",
    "Equipment engineered": "Peralatan yang direkayasa",
    "for the work ahead.": "untuk pekerjaan mendatang.",
    "View specifications \u2193": "Lihat spesifikasi \u2193",
    "Technical Specifications": "Spesifikasi Teknis",
    "Engineered Value": "Nilai Rekayasa",
    "Built around your operation.": "Dibangun sesuai operasional Anda.",
    "Applications": "Aplikasi",
    "Ready for demanding environments.": "Siap untuk lingkungan berat.",
    "Need a Specific Configuration?": "Butuh Konfigurasi Khusus?",
    "Discuss your operational requirements with our engineering team.": "Diskusikan kebutuhan operasional Anda dengan tim rekayasa kami.",
    "Choose a Configuration": "Pilih Konfigurasi",
    "Body color": "Warna bodi",
    "Add company logo": "Tambahkan logo perusahaan",
    "Pause rotation": "Jeda rotasi",
    "Auto rotate": "Putar otomatis",
    "Reset view": "Atur ulang tampilan",
    "Interactive 360\xB0": "Interaktif 360\xB0",
    "Drag to rotate": "Geser untuk memutar",
    "Scroll to zoom": "Gulir untuk memperbesar",
    "Upload your logo": "Unggah logo Anda",
    "Consistent mixing. Reliable delivery.": "Pencampuran konsisten. Pengiriman andal.",
    "Safe, efficient bulk material transport.": "Transportasi material curah yang aman dan efisien.",
    "Accurate production, configured for your site.": "Produksi akurat, dikonfigurasi untuk lokasi Anda.",
    "Controlled concrete placement, where it matters.": "Penempatan beton terkontrol di titik yang dibutuhkan.",
    "Compact and agile for urban operations": "Ringkas dan lincah untuk operasi perkotaan",
    "Higher capacity for large-scale ready-mix operations": "Kapasitas lebih tinggi untuk operasi ready-mix berskala besar",
    "High-capacity pneumatic bulk transportation": "Transportasi curah pneumatik berkapasitas tinggi",
    "Flexible installation and scalable configuration": "Instalasi fleksibel dan konfigurasi yang dapat dikembangkan",
    "Robust permanent solution for continuous production": "Solusi permanen yang kokoh untuk produksi berkelanjutan",
    "Project-configured reach and pumping performance": "Jangkauan dan performa pemompaan sesuai kebutuhan proyek",
    "Drum volume": "Volume drum",
    "Mixing capacity": "Kapasitas pencampuran",
    "Agitating capacity": "Kapasitas agitasi",
    "Drum revolution": "Putaran drum",
    "Drum inclination": "Kemiringan drum",
    "Water tank": "Tangki air",
    "Water flushing": "Pembilasan air",
    "Oil cooler": "Pendingin oli",
    "Nominal capacity": "Kapasitas nominal",
    "Payload reference": "Referensi muatan",
    "Working pressure": "Tekanan kerja",
    "Discharge speed": "Kecepatan bongkar",
    "Compressor": "Kompresor",
    "Tank design": "Desain tangki",
    "Typical material": "Material umum",
    "Road compliance": "Kepatuhan jalan",
    "Configuration": "Konfigurasi",
    "Production capacity": "Kapasitas produksi",
    "Aggregate bins": "Bin agregat",
    "Mixer type": "Tipe mixer",
    "Weighing system": "Sistem penimbangan",
    "Control system": "Sistem kontrol",
    "Silo configuration": "Konfigurasi silo",
    "Installation": "Instalasi",
    "Material handling": "Penanganan material",
    "Dust management": "Pengelolaan debu",
    "Commissioning": "Komisioning",
    "Mounting": "Pemasangan",
    "Boom reach": "Jangkauan boom",
    "Concrete output": "Output beton",
    "Pumping pressure": "Tekanan pompa",
    "Hydraulic system": "Sistem hidraulik",
    "Control": "Kontrol",
    "Chassis": "Sasis",
    "Final specification": "Spesifikasi akhir",
    "Ready-mix operations": "Operasi ready-mix",
    "Infrastructure projects": "Proyek infrastruktur",
    "Commercial construction": "Konstruksi komersial",
    "Urban concrete delivery": "Pengiriman beton perkotaan",
    "Cement distribution": "Distribusi semen",
    "Batching plant supply": "Pasokan batching plant",
    "Fly ash transport": "Transportasi fly ash",
    "Fine dry material logistics": "Logistik material kering halus",
    "Ready-mix plants": "Pabrik ready-mix",
    "Precast production": "Produksi pracetak",
    "Remote project sites": "Lokasi proyek terpencil",
    "High-rise construction": "Konstruksi gedung tinggi",
    "Infrastructure works": "Pekerjaan infrastruktur",
    "Commercial buildings": "Bangunan komersial",
    "Difficult-access placements": "Penempatan di lokasi sulit",
    "Manufacturing Portfolio": "Portofolio Manufaktur",
    "Equipment orders.": "Pesanan peralatan.",
    "Built and delivered.": "Diproduksi dan diserahkan.",
    "What we call a project": "Definisi proyek bagi kami",
    "A project is a customer manufacturing order\u2014from engineering confirmation and fabrication to inspection and equipment handover.": "Proyek adalah pesanan manufaktur pelanggan\u2014mulai dari konfirmasi rekayasa dan fabrikasi hingga pemeriksaan serta serah terima peralatan.",
    "Our Project Focus": "Fokus Proyek Kami",
    "Manufacturing work,": "Pekerjaan manufaktur,",
    "documented clearly.": "didokumentasikan dengan jelas.",
    "Selected Manufacturing Work": "Pekerjaan Manufaktur Pilihan",
    "Project records.": "Rekam proyek.",
    "All Projects": "Semua Proyek",
    "Preview structure": "Struktur pratinjau",
    "Customer names, quantities, locations, and photographs below are dummy data and must be replaced before public release.": "Nama pelanggan, jumlah, lokasi, dan foto di bawah merupakan data dummy dan harus diganti sebelum publikasi.",
    "Dummy data": "Data dummy",
    "Customer": "Pelanggan",
    "Location": "Lokasi",
    "Year": "Tahun",
    "View project record": "Lihat rekam proyek",
    "Every Order, One Clear Process": "Setiap Pesanan, Satu Proses yang Jelas",
    "From requirement": "Dari kebutuhan",
    "to handover.": "hingga serah terima.",
    "Requirement": "Kebutuhan",
    "Engineering": "Rekayasa",
    "Quality Control": "Kontrol Kualitas",
    "Handover": "Serah Terima",
    "Plan Your Equipment Order": "Rencanakan Pesanan Peralatan Anda",
    "Tell us what your fleet needs.": "Sampaikan kebutuhan armada Anda.",
    "Project record": "Rekam proyek",
    "Project Overview": "Ringkasan Proyek",
    "Built around the customer\u2019s operation.": "Dibangun sesuai operasional pelanggan.",
    "WGS Scope of Work": "Lingkup Pekerjaan WGS",
    "What we manufactured.": "Yang kami produksi.",
    "Production Documentation": "Dokumentasi Produksi",
    "From fabrication to delivery.": "Dari fabrikasi hingga pengiriman.",
    "Photo placeholders": "Placeholder foto",
    "Manufacturing process photo": "Foto proses manufaktur",
    "Assembly and finishing photo": "Foto perakitan dan finishing",
    "Completed units and handover photo": "Foto unit selesai dan serah terima",
    "Replace with project photo": "Ganti dengan foto proyek",
    "Project Stages": "Tahapan Proyek",
    "Need a Similar Configuration?": "Butuh Konfigurasi Serupa?",
    "Discuss your equipment order with WGS.": "Diskusikan pesanan peralatan Anda dengan WGS.",
    "Explore related product \u2192": "Lihat produk terkait \u2192",
    "Quantity": "Jumlah",
    "Model": "Model",
    "Capacity": "Kapasitas",
    "Status": "Status",
    "Completed": "Selesai",
    "In Production": "Dalam Produksi",
    "Delivered": "Telah Dikirim",
    "West Java": "Jawa Barat",
    "Central Java": "Jawa Tengah",
    "East Java": "Jawa Timur",
    "South Sulawesi": "Sulawesi Selatan",
    "units": "unit",
    "Contact WGS": "Hubungi WGS",
    "Let\u2019s build the": "Mari bangun",
    "right solution.": "solusi yang tepat.",
    "Discuss equipment specifications, production requirements, delivery planning, or after-sales support with our team.": "Diskusikan spesifikasi peralatan, kebutuhan produksi, rencana pengiriman, atau dukungan purnajual bersama tim kami.",
    "Direct contact": "Kontak langsung",
    "Get in Touch": "Hubungi Kami",
    "Clear information.": "Informasi jelas.",
    "Direct response.": "Respons langsung.",
    "Office address": "Alamat kantor",
    "Phone & WhatsApp": "Telepon & WhatsApp",
    "Email": "Email",
    "Speak with our team": "Bicara dengan tim kami",
    "Send an enquiry": "Kirim pertanyaan",
    "For product, quotation, and corporate enquiries.": "Untuk pertanyaan produk, penawaran, dan perusahaan.",
    "Visit Our Office": "Kunjungi Kantor Kami",
    "North Jakarta.": "Jakarta Utara.",
    "Use Google Maps for live directions to the WGS office and manufacturing location in Koja, North Jakarta.": "Gunakan Google Maps untuk petunjuk langsung menuju kantor dan lokasi manufaktur WGS di Koja, Jakarta Utara.",
    "Tell us what": "Sampaikan yang",
    "you need.": "Anda butuhkan.",
    "Choose equipment": "Pilih peralatan",
    "Add project requirements": "Tambahkan kebutuhan proyek",
    "Continue to WGS WhatsApp": "Lanjutkan ke WhatsApp WGS",
    "Your information": "Informasi Anda",
    "Equipment requirement": "Kebutuhan peralatan",
    "Full name": "Nama lengkap",
    "Company name": "Nama perusahaan",
    "Email address": "Alamat email",
    "Phone / WhatsApp": "Telepon / WhatsApp",
    "Product": "Produk",
    "Model / capacity": "Model / kapasitas",
    "Delivery / project location": "Lokasi pengiriman / proyek",
    "Target delivery timeline": "Target waktu pengiriman",
    "Additional requirements": "Kebutuhan tambahan",
    "Select product": "Pilih produk",
    "Spare Parts / After-Sales": "Suku Cadang / Purnajual",
    "Other Custom Equipment": "Peralatan Khusus Lainnya",
    "I confirm that the information above may be used by WGS to respond to this quotation request.": "Saya menyetujui informasi di atas digunakan WGS untuk menanggapi permintaan penawaran ini.",
    "Monday\u2013Friday \xB7 08:00\u201317:00 WIB": "Senin\u2013Jumat \xB7 08.00\u201317.00 WIB",
    "Your name": "Nama Anda",
    "Company": "Perusahaan",
    "Project location": "Lokasi proyek",
    "Requirements": "Kebutuhan",
    "Tell us what you need.": "Sampaikan kebutuhan Anda.",
    "The selected product is already filled in. Add your project details and continue through WhatsApp.": "Produk yang dipilih sudah terisi. Tambahkan detail proyek Anda dan lanjutkan melalui WhatsApp.",
    "Your request will continue through the official WGS WhatsApp number.": "Permintaan Anda akan dilanjutkan melalui nomor WhatsApp resmi WGS.",
    "Close": "Tutup"
  };
  Object.assign(translations, {
    "Years of": "Tahun",
    "Experience": "Pengalaman",
    "Nationwide": "Nasional",
    "Support": "Dukungan",
    "Custom": "Khusus",
    "Reliable": "Andal",
    "After-Sales": "Purnajual",
    "Explore product": "Lihat produk",
    "Bulk pneumatic system": "Sistem pneumatik curah",
    "Cement & fly ash": "Semen & fly ash",
    "PT Wira Gulfindo Sarana has supported Indonesia's concrete and construction industries for more than six decades. We engineer and manufacture dependable, high-performance equipment designed for the realities of local operations.": "PT Wira Gulfindo Sarana telah mendukung industri beton dan konstruksi Indonesia selama lebih dari enam dekade. Kami merekayasa dan memproduksi peralatan berkinerja tinggi yang andal untuk kondisi operasional lokal.",
    "From consultation and custom engineering to manufacturing and after-sales support, our team stays with every solution throughout its lifecycle.": "Mulai dari konsultasi dan rekayasa khusus hingga manufaktur dan dukungan purnajual, tim kami mendampingi setiap solusi sepanjang siklus penggunaannya.",
    "Explore engineered solutions developed for reliability, productivity, and long-term operational value.": "Jelajahi solusi rekayasa yang dikembangkan untuk keandalan, produktivitas, dan nilai operasional jangka panjang.",
    "Advanced engineering and simulation for optimal performance and durability.": "Rekayasa dan simulasi tingkat lanjut untuk performa serta ketahanan optimal.",
    "Integrated fabrication with strict quality control throughout every stage.": "Fabrikasi terintegrasi dengan kontrol kualitas ketat di setiap tahap.",
    "Genuine parts availability to protect uptime and equipment performance.": "Ketersediaan suku cadang asli untuk menjaga waktu operasi dan performa peralatan.",
    "Dedicated after-sales assistance and field service across Indonesia.": "Bantuan purnajual dan layanan lapangan khusus di seluruh Indonesia.",
    "A reliable engineering partner that understands operational demands and responds with practical solutions.": "Mitra rekayasa andal yang memahami tuntutan operasional dan memberikan solusi praktis.",
    "Industry Partner": "Mitra Industri",
    "WGS delivers 20 units to a leading ready-mix company": "WGS menyerahkan 20 unit kepada perusahaan ready-mix terkemuka",
    "New batching plant supports strategic infrastructure": "Batching plant baru mendukung infrastruktur strategis",
    "WGS strengthens after-sales support across Indonesia": "WGS memperkuat dukungan purnajual di seluruh Indonesia",
    "Quality Management": "Manajemen Mutu",
    "Environmental": "Lingkungan",
    "Certified": "Tersertifikasi",
    "Example: Q1 2027": "Contoh: Kuartal 1 2027",
    "Chassis preference, operating conditions, body colour, branding, or other technical requirements...": "Preferensi sasis, kondisi operasional, warna bodi, branding, atau kebutuhan teknis lainnya...",
    "Example: WM700 / 7 m\xB3": "Contoh: WM700 / 7 m\xB3",
    "Name": "Nama",
    "Phone": "Telepon"
  });
  Object.assign(translations, {
    "WGS concrete mixer bodies are engineered for dependable mixing, efficient discharge, and long-term operation in demanding Indonesian environments.": "Bodi mixer beton WGS direkayasa untuk pencampuran andal, pembongkaran efisien, dan pengoperasian jangka panjang di lingkungan Indonesia yang berat.",
    "Designed for pneumatic transportation and fast discharge of dry bulk materials including cement, fly ash, and fine sand.": "Dirancang untuk transportasi pneumatik dan pembongkaran cepat material curah kering, termasuk semen, fly ash, dan pasir halus.",
    "Modular and stationary batching plant solutions developed around project capacity, site constraints, material flow, and automation requirements.": "Solusi batching plant modular dan stasioner yang dikembangkan berdasarkan kapasitas proyek, keterbatasan lokasi, aliran material, dan kebutuhan otomatisasi.",
    "Truck-mounted concrete pump solutions configured for the required reach, output, chassis, and site operating conditions.": "Solusi pompa beton terpasang pada truk yang dikonfigurasi sesuai jangkauan, output, sasis, dan kondisi operasional lokasi.",
    "Purpose-built drum geometry": "Geometri drum yang dirancang khusus",
    "Durable drive system": "Sistem penggerak tahan lama",
    "Efficient discharge": "Pembongkaran efisien",
    "Nationwide after-sales support": "Dukungan purnajual nasional",
    "Fast pneumatic discharge": "Pembongkaran pneumatik cepat",
    "Optimized eccentric tank": "Tangki eksentrik yang dioptimalkan",
    "Pressure safety system": "Sistem pengaman tekanan",
    "Custom chassis integration": "Integrasi sasis khusus",
    "Accurate weighing": "Penimbangan akurat",
    "Modular engineering": "Rekayasa modular",
    "Integrated control system": "Sistem kontrol terintegrasi",
    "Installation and commissioning support": "Dukungan instalasi dan komisioning",
    "Stable boom operation": "Operasi boom stabil",
    "Reliable hydraulic system": "Sistem hidraulik andal",
    "Operator-focused controls": "Kontrol berorientasi operator",
    "Parts and maintenance support": "Dukungan suku cadang dan perawatan",
    "Specifications shown are reference configurations. Final specifications are confirmed based on chassis selection, operating requirements, and engineering review.": "Spesifikasi yang ditampilkan merupakan konfigurasi referensi. Spesifikasi akhir dikonfirmasi berdasarkan pilihan sasis, kebutuhan operasional, dan tinjauan rekayasa.",
    "Engineered around operational reliability and long-term serviceability.": "Direkayasa untuk keandalan operasional dan kemudahan perawatan jangka panjang.",
    "Interactive technical representation. Final body design and dimensions follow the approved engineering configuration.": "Representasi teknis interaktif. Desain dan dimensi bodi akhir mengikuti konfigurasi rekayasa yang disetujui.",
    "Production of 5 Concrete Mixer Truck Units": "Produksi 5 Unit Truk Mixer Beton",
    "Production of 3 Bulk Tank Units": "Produksi 3 Unit Tangki Curah",
    "Manufacture of 1 Modular Batching Plant": "Pembuatan 1 Unit Batching Plant Modular",
    "Production of 2 Concrete Pump Units": "Produksi 2 Unit Pompa Beton",
    "Production of 8 Mixer Bodies": "Produksi 8 Bodi Mixer",
    "Production of 5 Hi-Blow Tank Units": "Produksi 5 Unit Tangki Hi-Blow",
    "Manufacturing and installation of complete mixer bodies for a ready-mix fleet.": "Pembuatan dan pemasangan bodi mixer lengkap untuk armada ready-mix.",
    "Fabrication of pneumatic bulk tanks configured for cement transportation operations.": "Fabrikasi tangki curah pneumatik yang dikonfigurasi untuk operasi transportasi semen.",
    "A modular concrete-production system prepared around the customer\u2019s target output.": "Sistem produksi beton modular yang disiapkan sesuai target output pelanggan.",
    "Truck-mounted concrete pump units assembled and tested for fleet deployment.": "Unit pompa beton terpasang pada truk yang dirakit dan diuji untuk operasional armada.",
    "A multi-unit mixer body order produced to one approved fleet specification.": "Pesanan beberapa bodi mixer yang diproduksi dengan satu spesifikasi armada yang disetujui.",
    "Bulk tanker production with customer-specific discharge and branding requirements.": "Produksi tangki curah dengan kebutuhan pembongkaran dan branding khusus pelanggan.",
    "Requirement review": "Tinjauan kebutuhan",
    "Engineering approval": "Persetujuan rekayasa",
    "Fabrication & assembly": "Fabrikasi & perakitan",
    "Inspection & delivery": "Pemeriksaan & pengiriman",
    "Technical briefing": "Briefing teknis",
    "Tank fabrication": "Fabrikasi tangki",
    "System integration": "Integrasi sistem",
    "Final testing": "Pengujian akhir",
    "Site requirement": "Kebutuhan lokasi",
    "Detailed engineering": "Rekayasa terperinci",
    "Module production": "Produksi modul",
    "Handover support": "Dukungan serah terima",
    "Configuration": "Konfigurasi",
    "Fabrication": "Fabrikasi",
    "Assembly": "Perakitan",
    "Commissioning": "Komisioning",
    "Prototype approval": "Persetujuan prototipe",
    "Batch production": "Produksi massal",
    "Quality inspection": "Pemeriksaan kualitas",
    "Staged delivery": "Pengiriman bertahap",
    "Use the details below for general enquiries, office visits, or quotation discussions. Business hours are Monday to Friday, 08:00\u201317:00 WIB.": "Gunakan informasi berikut untuk pertanyaan umum, kunjungan kantor, atau pembahasan penawaran. Jam operasional Senin sampai Jumat, pukul 08.00\u201317.00 WIB.",
    "Share the required product, capacity, quantity, and delivery location. The form will prepare a structured request and continue through the official WGS WhatsApp number.": "Sampaikan produk, kapasitas, jumlah, dan lokasi pengiriman yang dibutuhkan. Formulir akan menyiapkan permintaan terstruktur dan melanjutkannya melalui nomor WhatsApp resmi WGS.",
    "For product, quotation, and corporate enquiries.": "Untuk pertanyaan produk, penawaran, dan perusahaan.",
    "Monday to Friday, 08:00\u201317:00 WIB.": "Senin sampai Jumat, 08.00\u201317.00 WIB."
  });
  var attributes = ["placeholder", "title", "aria-label"];
  var originalText = /* @__PURE__ */ new WeakMap();
  var originalAttributes = /* @__PURE__ */ new WeakMap();
  var language = "en";
  var observer;
  function readStoredLanguage() {
    try {
      return localStorage.getItem("wgs-language");
    } catch {
      return null;
    }
  }
  function storeLanguage(value) {
    try {
      localStorage.setItem("wgs-language", value);
    } catch {
    }
  }
  function translatedValue(value) {
    if (!value) return value;
    const match = value.match(/^(\s*)([\s\S]*?)(\s*)$/);
    if (!match) return value;
    return `${match[1]}${translations[match[2]] || match[2]}${match[3]}`;
  }
  function translateTextNode(node, target) {
    if (!originalText.has(node)) originalText.set(node, node.nodeValue);
    const original = originalText.get(node);
    node.nodeValue = target === "id" ? translatedValue(original) : original;
  }
  function translateAttribute(element, attribute, target) {
    let originals = originalAttributes.get(element);
    if (!originals) {
      originals = {};
      originalAttributes.set(element, originals);
    }
    if (!(attribute in originals)) originals[attribute] = element.getAttribute(attribute);
    element.setAttribute(attribute, target === "id" ? translatedValue(originals[attribute]) : originals[attribute]);
  }
  function translateElement(element, target) {
    if (!element || ["SCRIPT", "STYLE", "NOSCRIPT"].includes(element.tagName)) return;
    element.childNodes.forEach((node) => {
      if (node.nodeType === Node.TEXT_NODE) translateTextNode(node, target);
    });
    attributes.forEach((attribute) => {
      if (element.hasAttribute?.(attribute)) translateAttribute(element, attribute, target);
    });
  }
  function translateTree(root, target) {
    if (root.nodeType === Node.TEXT_NODE) {
      translateTextNode(root, target);
      return;
    }
    if (root.nodeType !== Node.ELEMENT_NODE && root.nodeType !== Node.DOCUMENT_NODE) return;
    if (root.nodeType === Node.ELEMENT_NODE) translateElement(root, target);
    root.querySelectorAll?.("*").forEach((element) => translateElement(element, target));
  }
  function updateControls() {
    document.querySelectorAll("[data-language-toggle]").forEach((button) => {
      button.setAttribute("aria-label", language === "en" ? "Switch to Indonesian" : "Ganti ke bahasa Inggris");
      button.innerHTML = language === "en" ? "<strong>EN</strong><span>/ ID</span>" : "<span>EN /</span><strong>ID</strong>";
    });
  }
  function ensureStyle() {
    if (document.querySelector("#wgs-i18n-style")) return;
    const style = document.createElement("style");
    style.id = "wgs-i18n-style";
    style.textContent = ".lang{cursor:pointer}.lang strong,.lang-mobile strong{font-weight:800}.lang-mobile{display:none;border:1px solid #4a5157;background:transparent;color:#fff;padding:10px 18px;font:600 12px var(--body)}.lang-mobile span{opacity:.5}@media(max-width:1000px){.main-nav>.lang-mobile{display:block}}";
    document.head.append(style);
  }
  function ensureControls() {
    ensureStyle();
    document.querySelectorAll(".nav-actions").forEach((actions) => {
      let button = actions.querySelector(".lang");
      if (!button) {
        button = document.createElement("button");
        button.className = "lang";
        button.type = "button";
        actions.prepend(button);
      }
      button.dataset.languageToggle = "";
    });
    document.querySelectorAll(".main-nav").forEach((nav2) => {
      if (nav2.querySelector(".lang-mobile")) return;
      const button = document.createElement("button");
      button.className = "lang-mobile";
      button.type = "button";
      button.dataset.languageToggle = "";
      nav2.append(button);
    });
    document.querySelectorAll("[data-language-toggle]").forEach((button) => {
      if (button.dataset.languageReady) return;
      button.dataset.languageReady = "true";
      button.addEventListener("click", () => setLanguage(language === "en" ? "id" : "en"));
    });
    updateControls();
  }
  function setLanguage(target) {
    language = target === "id" ? "id" : "en";
    storeLanguage(language);
    document.documentElement.lang = language;
    document.documentElement.dataset.language = language;
    translateTree(document.body, language);
    updateControls();
    window.dispatchEvent(new CustomEvent("wgs:languagechange", { detail: { language } }));
  }
  function initI18n() {
    if (!document.body) return;
    ensureControls();
    setLanguage(readStoredLanguage() || (navigator.language?.toLowerCase().startsWith("id") ? "id" : "en"));
    if (observer) return;
    observer = new MutationObserver((mutations) => mutations.forEach((mutation) => mutation.addedNodes.forEach((node) => translateTree(node, language))));
    observer.observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", initI18n);
  else initI18n();

  // ../../sites/wgs-corporate-landing/public/landing/site-navigation.js
  if (!document.querySelector("link[data-responsive-styles]")) {
    const responsive = document.createElement("link");
    responsive.rel = "stylesheet";
    responsive.href = "responsive.css";
    responsive.dataset.responsiveStyles = "";
    document.head.append(responsive);
  }
  var items = [
    ["Concrete Mixer Truck", "concrete-mixer.html", "WM300 \xB7 WM700"],
    ["Hi-Blow Truck", "hi-blow.html", "Bulk pneumatic transport"],
    ["Batching Plant", "batching-plant.html", "Modular \xB7 Stationary"],
    ["Concrete Pump", "concrete-pump.html", "Truck-mounted solution"]
  ];
  function enhanceProductNavigation() {
    initI18n();
    document.querySelectorAll('a[href="products.html"]').forEach((link) => link.href = "index.html#products");
    document.querySelectorAll(".main-nav a").forEach((link) => {
      if (link.textContent.trim() === "Projects") link.href = "projects.html";
      if (link.textContent.trim() === "Contact") link.href = "contact.html";
    });
    document.querySelectorAll('.nav-actions a[href*="#contact"]').forEach((link) => link.href = "contact.html#quotation");
    document.querySelectorAll('footer a[href="mailto:info@wgs.co.id"]').forEach((link) => {
      link.href = "mailto:wira.marketing@gmail.com";
      link.textContent = "wira.marketing@gmail.com";
    });
    document.querySelectorAll('footer a[href="tel:+622100000000"]').forEach((link) => {
      link.href = "tel:+62811146168";
      link.textContent = "+62 811-146-168";
    });
    document.querySelectorAll(".main-nav").forEach((nav2) => {
      const link = [...nav2.children].find((el) => el.tagName === "A" && (["Products", "Produk"].includes(el.textContent.trim()) || el.getAttribute("href")?.includes("#products")));
      if (!link || link.closest(".product-nav")) return;
      const wrap = document.createElement("div");
      wrap.className = "product-nav";
      link.before(wrap);
      wrap.append(link);
      const menu = document.createElement("div");
      menu.className = "product-mega";
      menu.setAttribute("aria-label", "Product menu");
      menu.innerHTML = `<div class="mega-intro"><span>Product Range</span><strong>Engineered solutions for demanding operations.</strong><span style="margin-top:auto;font-size:9px;font-weight:700;text-transform:uppercase">Choose a product</span></div><div class="mega-links">${items.map(([name, url, meta], i) => `<a href="${url}"><b>0${i + 1}</b><span><strong>${name}</strong><small>${meta}</small></span><i>\u2197</i></a>`).join("")}</div>`;
      wrap.append(menu);
      link.setAttribute("aria-haspopup", "true");
      link.setAttribute("aria-expanded", "false");
      link.addEventListener("click", (event) => {
        event.preventDefault();
        event.stopImmediatePropagation();
        const open = wrap.classList.toggle("keyboard-open");
        link.setAttribute("aria-expanded", String(open));
      }, { capture: true });
      link.addEventListener("keydown", (e) => {
        if (e.key === "ArrowDown") {
          e.preventDefault();
          wrap.classList.add("keyboard-open");
          menu.querySelector("a").focus();
        }
      });
      wrap.addEventListener("focusout", (e) => {
        if (!wrap.contains(e.relatedTarget)) {
          wrap.classList.remove("keyboard-open");
          link.setAttribute("aria-expanded", "false");
        }
      });
      document.addEventListener("click", (event) => {
        if (!wrap.contains(event.target)) {
          wrap.classList.remove("keyboard-open");
          link.setAttribute("aria-expanded", "false");
        }
      });
      if (!nav2.querySelector(".mobile-nav-footer")) {
        const footer = document.createElement("div");
        footer.className = "mobile-nav-footer";
        footer.innerHTML = '<span>Direct contact</span><a href="tel:+62811146168">+62 811-146-168</a><a href="mailto:wira.marketing@gmail.com">wira.marketing@gmail.com</a><a class="mobile-quote-link" href="contact.html#quotation">Request a Quote <b>\u2192</b></a>';
        nav2.append(footer);
      }
    });
  }
  document.addEventListener("DOMContentLoaded", enhanceProductNavigation);

  // ../../sites/wgs-corporate-landing/public/landing/project-list.js
  var filters = ["All Projects", ...new Set(PROJECTS.map((project) => project.category))];
  var grid = document.querySelector("#project-grid");
  var filterBar = document.querySelector("#project-filters");
  function projectCard(project, index) {
    return `<article class="project-record reveal" style="--project-image:url('${project.image}')">
    <a class="record-visual" href="project.html?id=${project.id}" aria-label="View ${project.title}">
      <span class="record-number">${String(index + 1).padStart(2, "0")}</span>
      <span class="record-status">${project.status}</span>
      ${project.dummy ? '<span class="record-dummy">Dummy data</span>' : ""}
    </a>
    <div class="record-card-copy">
      <p>${project.category}</p>
      <h3><a href="project.html?id=${project.id}">${project.title}</a></h3>
      <div class="record-facts"><span><small>Customer</small>${project.customer}</span><span><small>Location</small>${project.location}</span><span><small>Year</small>${project.year}</span></div>
      <a class="record-link" href="project.html?id=${project.id}">View project record <span>\u2197</span></a>
    </div>
  </article>`;
  }
  function revealElements() {
    const observer2 = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer2.unobserve(entry.target);
      }
    }), { threshold: 0.08 });
    document.querySelectorAll(".reveal:not(.visible)").forEach((element) => observer2.observe(element));
  }
  function render(category = "All Projects") {
    const projects = category === "All Projects" ? PROJECTS : PROJECTS.filter((project) => project.category === category);
    grid.innerHTML = projects.map(projectCard).join("");
    document.querySelectorAll("[data-project-filter]").forEach((button) => button.classList.toggle("active", button.dataset.projectFilter === category));
    revealElements();
  }
  filterBar.innerHTML = filters.map((filter, index) => `<button class="${index === 0 ? "active" : ""}" type="button" data-project-filter="${filter}">${filter}</button>`).join("");
  filterBar.addEventListener("click", (event) => {
    const button = event.target.closest("[data-project-filter]");
    if (button) render(button.dataset.projectFilter);
  });
  render();
  enhanceProductNavigation();
  document.querySelector("#year").textContent = (/* @__PURE__ */ new Date()).getFullYear();
  var toggle = document.querySelector(".menu-toggle");
  var nav = document.querySelector(".main-nav");
  toggle?.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!open));
    nav.classList.toggle("open");
    document.body.classList.toggle("menu-open");
  });
})();
