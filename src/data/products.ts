/**
 * Catalog source: WELTORQUE technical catalogue + Website LIST 04-12-2026.
 * 89 products — the original 41 PDF pages plus the 48 listings from the
 * Website LIST workbook — with exact technical descriptions,
 * specification table, "Common applications" list and the original page image.
 * Prices / MOQ / stock are the acting catalogue values used by COD checkout; the PDF contains no commercial data.
 */
export type Product = {
  id: string;
  sku: string;
  name: string;
  slug: string;
  category: string; // category id
  shortDescription: string;
  fullDescription: string;
  material: string;
  grade: string;
  finish: string;
  diameter: string;
  length: string;
  threadType: string;
  threadPitch: string;
  standard: string;
  strength: string;
  propertyClass: string;
  fastenerType: string;
  remark: string;
  availableSizes: string[];
  price: number | null; // null = quote-only
  currency: string;
  moq: number;
  stockStatus: 'in-stock' | 'low-stock' | 'made-to-order' | 'quote-only';
  images: string[];
  modelPath: string | null;
  specs: { label: string; value: string }[];
  related: string[];
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  sample: boolean;
  featured: boolean;
  /** Page number in the supplied WELTORQUE catalogue (PDF-sourced products only). */
  catalogPage?: number;
  /** Intro paragraph that appears before the technical description in the PDF. */
  catalogIntro?: string;
  /** "Common applications" bullet list from the PDF. */
  applications?: string[];
};

export const products: Product[] = [
  {
    "id": "e01",
    "sku": "SHCS-M2X10",
    "name": "M2 SHCS × 10 mm",
    "slug": "m2-shcs-10",
    "category": "m2-fasteners",
    "shortDescription": "M2 SHCS × 10 mm · ISO 4762 / DIN 912",
    "fullDescription": "A Standard M2x10 SHCS is a precision metric fastener with a nominal thread diameter of 2 mm and a length of 10 mm, measured from the underside of the head to the tip. It is designed for secure fastening in compact mechanical assemblies where accurate positioning, reliable clamping force, and limited installation space are required.",
    "material": "Standard Material (STD)",
    "grade": "A4-80",
    "finish": "Standard (as supplied)",
    "diameter": "M2",
    "length": "10 mm",
    "threadType": "Metric coarse",
    "threadPitch": "0.4 mm",
    "standard": "ISO 4762 / DIN 912",
    "strength": "—",
    "propertyClass": "—",
    "fastenerType": "Socket Head Cap Screw",
    "remark": "—",
    "availableSizes": [
      "M2 × 10"
    ],
    "price": 4.5,
    "currency": "INR",
    "moq": 100,
    "stockStatus": "in-stock",
    "images": [
      "/products/catalog/shcs-m2x10.jpg"
    ],
    "modelPath": null,
    "specs": [
      {
        "label": "Fastener type",
        "value": "Socket Head Cap Screw"
      },
      {
        "label": "Standard",
        "value": "ISO 4762 / DIN 912"
      },
      {
        "label": "Thread diameter",
        "value": "M2 (2 mm)"
      },
      {
        "label": "Length",
        "value": "10 mm"
      },
      {
        "label": "Thread pitch",
        "value": "0.4 mm"
      },
      {
        "label": "Head diameter",
        "value": "4.0 mm"
      },
      {
        "label": "Head height",
        "value": "2.0 mm"
      },
      {
        "label": "Allen key size",
        "value": "1.5 mm"
      },
      {
        "label": "Drive type",
        "value": "Internal Hex"
      },
      {
        "label": "Material",
        "value": "Standard Material (STD)"
      },
      {
        "label": "Finish",
        "value": "Standard (as supplied)"
      },
      {
        "label": "Grade",
        "value": "A4-80"
      }
    ],
    "related": [
      "e02",
      "e03",
      "e04"
    ],
    "seoTitle": "M2 SHCS × 10 mm | WELTOQ",
    "seoDescription": "M2 SHCS × 10 mm · ISO 4762 / DIN 912. A Standard M2x10 SHCS is a precision metric fastener with a nominal thread diameter of 2 mm and a length of 10 mm, measured from the underside of the head to th…",
    "keywords": [
      "M2",
      "m2 shcs × 10 mm",
      "din-912",
      "fastener",
      "Socket Head Cap Screw",
      "ISO 4762 / DIN 912",
      "WELTOQ catalogue"
    ],
    "sample": false,
    "featured": true,
    "catalogPage": 1,
    "catalogIntro": "SHCS stands for Socket Head Cap Screw. It is a metric threaded fastener featuring a cylindrical head and internal hexagonal (Allen) drive.",
    "applications": [
      "Precision engineering assemblies",
      "Electronics and electrical enclosures",
      "Robotics and automation equipment",
      "3D printers and miniature mechanisms",
      "Industrial machinery and fixtures"
    ]
  },
  {
    "id": "e02",
    "sku": "SHCS-M2X12",
    "name": "M2 SHCS × 12 mm",
    "slug": "m2-shcs-12",
    "category": "m2-fasteners",
    "shortDescription": "M2 SHCS × 12 mm · ISO 4762 / DIN 912",
    "fullDescription": "A Standard M2×12 SHCS (Socket Head Cap Screw) is a metric threaded fastener featuring a cylindrical head with an internal hexagonal (Allen) drive. It has a nominal thread diameter of 2 mm and a length of 12 mm, measured from the underside of the head to the tip. It provides reliable clamping force and is suitable for compact mechanical assemblies requiring precision fastening.",
    "material": "Standard Material (STD)",
    "grade": "A4-80",
    "finish": "Standard (as supplied)",
    "diameter": "M2",
    "length": "12 mm",
    "threadType": "Metric coarse",
    "threadPitch": "0.4 mm",
    "standard": "ISO 4762 / DIN 912",
    "strength": "—",
    "propertyClass": "—",
    "fastenerType": "Socket Head Cap Screw",
    "remark": "—",
    "availableSizes": [
      "M2 × 12"
    ],
    "price": 4.8,
    "currency": "INR",
    "moq": 100,
    "stockStatus": "in-stock",
    "images": [
      "/products/catalog/shcs-m2x12.jpg"
    ],
    "modelPath": null,
    "specs": [
      {
        "label": "Fastener type",
        "value": "Socket Head Cap Screw"
      },
      {
        "label": "Standard",
        "value": "ISO 4762 / DIN 912"
      },
      {
        "label": "Thread diameter",
        "value": "M2 (2 mm)"
      },
      {
        "label": "Length",
        "value": "12 mm"
      },
      {
        "label": "Thread pitch",
        "value": "0.4 mm"
      },
      {
        "label": "Head diameter",
        "value": "4.0 mm"
      },
      {
        "label": "Head height",
        "value": "2.0 mm"
      },
      {
        "label": "Allen key size",
        "value": "1.5 mm"
      },
      {
        "label": "Drive type",
        "value": "Internal Hex"
      },
      {
        "label": "Material",
        "value": "Standard Material (STD)"
      },
      {
        "label": "Surface finish",
        "value": "Standard (as supplied)"
      },
      {
        "label": "Grade",
        "value": "A4-80"
      }
    ],
    "related": [
      "e01",
      "e03",
      "e04"
    ],
    "seoTitle": "M2 SHCS × 12 mm | WELTOQ",
    "seoDescription": "M2 SHCS × 12 mm · ISO 4762 / DIN 912. A Standard M2×12 SHCS (Socket Head Cap Screw) is a metric threaded fastener featuring a cylindrical head with an internal hexagonal (Allen) drive. It has a nomi…",
    "keywords": [
      "M2",
      "m2 shcs × 12 mm",
      "din-912",
      "fastener",
      "Socket Head Cap Screw",
      "ISO 4762 / DIN 912",
      "WELTOQ catalogue"
    ],
    "sample": false,
    "featured": false,
    "catalogPage": 2,
    "applications": [
      "Precision engineering assemblies",
      "Electronic equipment and enclosures",
      "Robotics and automation systems",
      "3D printers and miniature mechanisms",
      "Industrial machinery and fixtures"
    ]
  },
  {
    "id": "e03",
    "sku": "SHCS-M2X16",
    "name": "M2 SHCS × 16 mm",
    "slug": "m2-shcs-16",
    "category": "m2-fasteners",
    "shortDescription": "M2 SHCS × 16 mm · ISO 4762 / DIN 912",
    "fullDescription": "A Standard M2×16 SHCS (Socket Head Cap Screw) is a metric fastener with a cylindrical head and internal hexagonal (Allen) drive. It features a nominal thread diameter of 2 mm and a thread length of 16 mm, measured from the underside of the head to the tip. It is designed for secure fastening in precision mechanical assemblies, particularly where compact dimensions and reliable clamping force are required.",
    "material": "Standard Material (STD)",
    "grade": "A4-80",
    "finish": "Standard (as supplied)",
    "diameter": "M2",
    "length": "16 mm",
    "threadType": "Metric coarse",
    "threadPitch": "0.4 mm",
    "standard": "ISO 4762 / DIN 912",
    "strength": "—",
    "propertyClass": "—",
    "fastenerType": "Socket Head Cap Screw",
    "remark": "—",
    "availableSizes": [
      "M2 × 16"
    ],
    "price": 5.4,
    "currency": "INR",
    "moq": 100,
    "stockStatus": "in-stock",
    "images": [
      "/products/catalog/shcs-m2x16.jpg"
    ],
    "modelPath": null,
    "specs": [
      {
        "label": "Fastener type",
        "value": "Socket Head Cap Screw"
      },
      {
        "label": "Standard",
        "value": "ISO 4762 / DIN 912"
      },
      {
        "label": "Thread diameter",
        "value": "M2 (2 mm)"
      },
      {
        "label": "Length",
        "value": "16 mm"
      },
      {
        "label": "Thread pitch",
        "value": "0.4 mm"
      },
      {
        "label": "Head diameter",
        "value": "4.0 mm"
      },
      {
        "label": "Head height",
        "value": "2.0 mm"
      },
      {
        "label": "Allen key size",
        "value": "1.5 mm"
      },
      {
        "label": "Drive type",
        "value": "Internal Hex"
      },
      {
        "label": "Material",
        "value": "Standard Material (STD)"
      },
      {
        "label": "Surface finish",
        "value": "Standard (as supplied)"
      },
      {
        "label": "Grade",
        "value": "A4-80"
      }
    ],
    "related": [
      "e01",
      "e02",
      "e04"
    ],
    "seoTitle": "M2 SHCS × 16 mm | WELTOQ",
    "seoDescription": "M2 SHCS × 16 mm · ISO 4762 / DIN 912. A Standard M2×16 SHCS (Socket Head Cap Screw) is a metric fastener with a cylindrical head and internal hexagonal (Allen) drive. It features a nominal thread di…",
    "keywords": [
      "M2",
      "m2 shcs × 16 mm",
      "din-912",
      "fastener",
      "Socket Head Cap Screw",
      "ISO 4762 / DIN 912",
      "WELTOQ catalogue"
    ],
    "sample": false,
    "featured": false,
    "catalogPage": 3,
    "applications": [
      "Precision engineering assemblies",
      "Electronics and electrical enclosures",
      "Robotics and automation equipment",
      "3D printers and miniature mechanisms",
      "Industrial machinery and fixtures"
    ]
  },
  {
    "id": "e04",
    "sku": "NUT-M2",
    "name": "M2 NUTS",
    "slug": "m2-nuts",
    "category": "m2-fasteners",
    "shortDescription": "M2 NUTS · ISO 4032 / DIN 934",
    "fullDescription": "A Standard M2 Hex Nut is a metric, six-sided threaded fastener designed to mate with an M2 screw or bolt. It features an internal metric thread and six external flat sides for tightening with a suitable wrench or spanner. It provides a reliable fastening solution for securing components in compact mechanical assemblies, electronics, robotics, and precision engineering applications.",
    "material": "Standard Material (STD)",
    "grade": "A4",
    "finish": "Standard (as supplied)",
    "diameter": "M2",
    "length": "—",
    "threadType": "Metric coarse",
    "threadPitch": "0.4 mm",
    "standard": "ISO 4032 / DIN 934",
    "strength": "—",
    "propertyClass": "—",
    "fastenerType": "Standard Hex Nut",
    "remark": "—",
    "availableSizes": [
      "M2"
    ],
    "price": 2.5,
    "currency": "INR",
    "moq": 100,
    "stockStatus": "in-stock",
    "images": [
      "/products/catalog/hex-nut-m2.jpg"
    ],
    "modelPath": null,
    "specs": [
      {
        "label": "Fastener type",
        "value": "Standard Hex Nut"
      },
      {
        "label": "Standard",
        "value": "ISO 4032 / DIN 934"
      },
      {
        "label": "Thread size",
        "value": "M2 (2 mm)"
      },
      {
        "label": "Thread pitch",
        "value": "0.4 mm"
      },
      {
        "label": "Across flats",
        "value": "4.0 mm"
      },
      {
        "label": "Nut thickness",
        "value": "1.6 mm"
      },
      {
        "label": "Nut type",
        "value": "Hex Nut (Full Nut)"
      },
      {
        "label": "Material",
        "value": "Standard Material (STD)"
      },
      {
        "label": "Surface finish",
        "value": "Standard (as supplied)"
      },
      {
        "label": "Grade",
        "value": "A4"
      }
    ],
    "related": [
      "e01",
      "e02",
      "e03"
    ],
    "seoTitle": "M2 NUTS | WELTOQ",
    "seoDescription": "M2 NUTS · ISO 4032 / DIN 934. A Standard M2 Hex Nut is a metric, six-sided threaded fastener designed to mate with an M2 screw or bolt. It features an internal metric thread and six external…",
    "keywords": [
      "M2",
      "m2 nuts",
      "din-934",
      "fastener",
      "Standard Hex Nut",
      "ISO 4032 / DIN 934",
      "WELTOQ catalogue"
    ],
    "sample": false,
    "featured": false,
    "catalogPage": 37,
    "applications": [
      "Securing M2 screws and bolts",
      "Compact mechanical assemblies",
      "Electronics and small enclosures",
      "Robotics, drones, and miniature mechanisms",
      "3D printers and precision equipment"
    ]
  },
  {
    "id": "e06",
    "sku": "SHCS-M3X10",
    "name": "M3 SHCS × 10 mm",
    "slug": "m3-shcs-10",
    "category": "m3-fasteners",
    "shortDescription": "M3 SHCS × 10 mm · ISO 4762 / DIN 912",
    "fullDescription": "A Standard M3×10 SHCS (Socket Head Cap Screw) is a metric fastener featuring a cylindrical head with an internal hexagonal (Allen) drive. It has a nominal thread diameter of 3 mm and a length of 10 mm, measured from the underside of the head to the tip. It provides reliable clamping force and is widely used in mechanical assemblies, machinery, electronics, and precision engineering applications.",
    "material": "Standard Material (STD)",
    "grade": "A4",
    "finish": "Standard (as supplied)",
    "diameter": "M3",
    "length": "10 mm",
    "threadType": "Metric coarse",
    "threadPitch": "0.5 mm",
    "standard": "ISO 4762 / DIN 912",
    "strength": "—",
    "propertyClass": "—",
    "fastenerType": "Socket Head Cap Screw",
    "remark": "—",
    "availableSizes": [
      "M3 × 10"
    ],
    "price": 5.2,
    "currency": "INR",
    "moq": 100,
    "stockStatus": "in-stock",
    "images": [
      "/products/catalog/shcs-m3x10.jpg"
    ],
    "modelPath": null,
    "specs": [
      {
        "label": "Fastener type",
        "value": "Socket Head Cap Screw"
      },
      {
        "label": "Standard",
        "value": "ISO 4762 / DIN 912"
      },
      {
        "label": "Thread diameter",
        "value": "M3 (3 mm)"
      },
      {
        "label": "Length",
        "value": "10 mm"
      },
      {
        "label": "Thread pitch",
        "value": "0.5 mm"
      },
      {
        "label": "Head diameter",
        "value": "5.5 mm"
      },
      {
        "label": "Head height",
        "value": "3.0 mm"
      },
      {
        "label": "Allen key size",
        "value": "2.5 mm"
      },
      {
        "label": "Drive type",
        "value": "Internal Hex"
      },
      {
        "label": "Material",
        "value": "Standard Material (STD)"
      },
      {
        "label": "Surface finish",
        "value": "Standard (as supplied)"
      },
      {
        "label": "Grade",
        "value": "A4"
      }
    ],
    "related": [
      "e07",
      "e08",
      "e09"
    ],
    "seoTitle": "M3 SHCS × 10 mm | WELTOQ",
    "seoDescription": "M3 SHCS × 10 mm · ISO 4762 / DIN 912. A Standard M3×10 SHCS (Socket Head Cap Screw) is a metric fastener featuring a cylindrical head with an internal hexagonal (Allen) drive. It has a nominal threa…",
    "keywords": [
      "M3",
      "m3 shcs × 10 mm",
      "din-912",
      "fastener",
      "Socket Head Cap Screw",
      "ISO 4762 / DIN 912",
      "WELTOQ catalogue"
    ],
    "sample": false,
    "featured": false,
    "catalogPage": 4,
    "applications": [
      "General mechanical assemblies",
      "Electronics and electrical enclosures",
      "Robotics and automation equipment",
      "3D printers and prototyping machines",
      "Industrial machinery and fixtures"
    ]
  },
  {
    "id": "e07",
    "sku": "SHCS-M3X12",
    "name": "M3 SHCS × 12 mm",
    "slug": "m3-shcs-12",
    "category": "m3-fasteners",
    "shortDescription": "M3 SHCS × 12 mm · ISO 4762 / DIN 912",
    "fullDescription": "A Standard M3×12 SHCS (Socket Head Cap Screw) is a metric threaded fastener featuring a cylindrical head with an internal hexagonal (Allen) drive. It has a nominal thread diameter of 3 mm and a length of 12 mm, measured from the underside of the head to the tip. It provides reliable clamping force and is suitable for mechanical assemblies requiring secure fastening, precision alignment, and durability.",
    "material": "Standard Material (STD)",
    "grade": "A4",
    "finish": "Standard (as supplied)",
    "diameter": "M3",
    "length": "12 mm",
    "threadType": "Metric coarse",
    "threadPitch": "0.5 mm",
    "standard": "ISO 4762 / DIN 912",
    "strength": "—",
    "propertyClass": "—",
    "fastenerType": "Socket Head Cap Screw",
    "remark": "—",
    "availableSizes": [
      "M3 × 12"
    ],
    "price": 5.5,
    "currency": "INR",
    "moq": 100,
    "stockStatus": "in-stock",
    "images": [
      "/products/catalog/shcs-m3x12.jpg"
    ],
    "modelPath": null,
    "specs": [
      {
        "label": "Fastener type",
        "value": "Socket Head Cap Screw"
      },
      {
        "label": "Standard",
        "value": "ISO 4762 / DIN 912"
      },
      {
        "label": "Thread diameter",
        "value": "M3 (3 mm)"
      },
      {
        "label": "Length",
        "value": "12 mm"
      },
      {
        "label": "Thread pitch",
        "value": "0.5 mm"
      },
      {
        "label": "Head diameter",
        "value": "5.5 mm"
      },
      {
        "label": "Head height",
        "value": "3.0 mm"
      },
      {
        "label": "Allen key size",
        "value": "2.5 mm"
      },
      {
        "label": "Drive type",
        "value": "Internal Hex"
      },
      {
        "label": "Material",
        "value": "Standard Material (STD)"
      },
      {
        "label": "Surface finish",
        "value": "Standard (as supplied)"
      },
      {
        "label": "Grade",
        "value": "A4"
      }
    ],
    "related": [
      "e06",
      "e08",
      "e09"
    ],
    "seoTitle": "M3 SHCS × 12 mm | WELTOQ",
    "seoDescription": "M3 SHCS × 12 mm · ISO 4762 / DIN 912. A Standard M3×12 SHCS (Socket Head Cap Screw) is a metric threaded fastener featuring a cylindrical head with an internal hexagonal (Allen) drive. It has a nomi…",
    "keywords": [
      "M3",
      "m3 shcs × 12 mm",
      "din-912",
      "fastener",
      "Socket Head Cap Screw",
      "ISO 4762 / DIN 912",
      "WELTOQ catalogue"
    ],
    "sample": false,
    "featured": false,
    "catalogPage": 5,
    "applications": [
      "Precision mechanical assemblies",
      "Electronics and electrical enclosures",
      "Robotics and automation equipment",
      "3D printers and prototyping machines",
      "Industrial machinery and fixtures"
    ]
  },
  {
    "id": "e08",
    "sku": "SHCS-M3X16",
    "name": "M3 SHCS × 16 mm",
    "slug": "m3-shcs-16",
    "category": "m3-fasteners",
    "shortDescription": "M3 SHCS × 16 mm · ISO 4762 / DIN 912",
    "fullDescription": "A Standard M3×16 SHCS (Socket Head Cap Screw) is a metric threaded fastener featuring a cylindrical head with an internal hexagonal (Allen) drive. It has a nominal thread diameter of 3 mm and a length of 16 mm, measured from the underside of the head to the tip. It provides reliable clamping force and is suitable for mechanical assemblies requiring secure fastening, precision alignment, and durability.",
    "material": "Standard Material (STD)",
    "grade": "A4",
    "finish": "Standard (as supplied)",
    "diameter": "M3",
    "length": "16 mm",
    "threadType": "Metric coarse",
    "threadPitch": "0.5 mm",
    "standard": "ISO 4762 / DIN 912",
    "strength": "—",
    "propertyClass": "—",
    "fastenerType": "Socket Head Cap Screw",
    "remark": "—",
    "availableSizes": [
      "M3 × 16"
    ],
    "price": 6.1,
    "currency": "INR",
    "moq": 100,
    "stockStatus": "in-stock",
    "images": [
      "/products/catalog/shcs-m3x16.jpg"
    ],
    "modelPath": null,
    "specs": [
      {
        "label": "Fastener type",
        "value": "Socket Head Cap Screw"
      },
      {
        "label": "Standard",
        "value": "ISO 4762 / DIN 912"
      },
      {
        "label": "Thread diameter",
        "value": "M3 (3 mm)"
      },
      {
        "label": "Length",
        "value": "16 mm"
      },
      {
        "label": "Thread pitch",
        "value": "0.5 mm"
      },
      {
        "label": "Head diameter",
        "value": "5.5 mm"
      },
      {
        "label": "Head height",
        "value": "3.0 mm"
      },
      {
        "label": "Allen key size",
        "value": "2.5 mm"
      },
      {
        "label": "Drive type",
        "value": "Internal Hex"
      },
      {
        "label": "Material",
        "value": "Standard Material (STD)"
      },
      {
        "label": "Surface finish",
        "value": "Standard (as supplied)"
      },
      {
        "label": "Grade",
        "value": "A4"
      }
    ],
    "related": [
      "e06",
      "e07",
      "e09"
    ],
    "seoTitle": "M3 SHCS × 16 mm | WELTOQ",
    "seoDescription": "M3 SHCS × 16 mm · ISO 4762 / DIN 912. A Standard M3×16 SHCS (Socket Head Cap Screw) is a metric threaded fastener featuring a cylindrical head with an internal hexagonal (Allen) drive. It has a nomi…",
    "keywords": [
      "M3",
      "m3 shcs × 16 mm",
      "din-912",
      "fastener",
      "Socket Head Cap Screw",
      "ISO 4762 / DIN 912",
      "WELTOQ catalogue"
    ],
    "sample": false,
    "featured": true,
    "catalogPage": 6,
    "applications": [
      "Precision mechanical assemblies",
      "Electronics and electrical enclosures",
      "Robotics and automation equipment",
      "3D printers and prototyping machines",
      "Industrial machinery and fixtures"
    ]
  },
  {
    "id": "e09",
    "sku": "SHCS-M3X20",
    "name": "M3 SHCS × 20 mm",
    "slug": "m3-shcs-20",
    "category": "m3-fasteners",
    "shortDescription": "M3 SHCS × 20 mm · ISO 4762 / DIN 912",
    "fullDescription": "A Standard M3×20 SHCS (Socket Head Cap Screw) is a metric threaded fastener featuring a cylindrical head with an internal hexagonal (Allen) drive. It has a nominal thread diameter of 3 mm and a length of 20 mm, measured from the underside of the head to the tip. It provides secure clamping force and is suitable for mechanical assemblies requiring reliable fastening, precision alignment, and structural stability.",
    "material": "Standard Material (STD)",
    "grade": "A4",
    "finish": "Standard (as supplied)",
    "diameter": "M3",
    "length": "20 mm",
    "threadType": "Metric coarse",
    "threadPitch": "0.5 mm",
    "standard": "ISO 4762 / DIN 912",
    "strength": "—",
    "propertyClass": "—",
    "fastenerType": "Socket Head Cap Screw",
    "remark": "—",
    "availableSizes": [
      "M3 × 20"
    ],
    "price": 6.7,
    "currency": "INR",
    "moq": 100,
    "stockStatus": "in-stock",
    "images": [
      "/products/catalog/shcs-m3x20.jpg"
    ],
    "modelPath": null,
    "specs": [
      {
        "label": "Fastener type",
        "value": "Socket Head Cap Screw"
      },
      {
        "label": "Standard",
        "value": "ISO 4762 / DIN 912"
      },
      {
        "label": "Thread diameter",
        "value": "M3 (3 mm)"
      },
      {
        "label": "Length",
        "value": "20 mm"
      },
      {
        "label": "Thread pitch",
        "value": "0.5 mm"
      },
      {
        "label": "Head diameter",
        "value": "5.5 mm"
      },
      {
        "label": "Head height",
        "value": "3.0 mm"
      },
      {
        "label": "Allen key size",
        "value": "2.5 mm"
      },
      {
        "label": "Drive type",
        "value": "Internal Hex"
      },
      {
        "label": "Material",
        "value": "Standard Material (STD)"
      },
      {
        "label": "Surface finish",
        "value": "Standard (as supplied)"
      },
      {
        "label": "Grade",
        "value": "A4"
      }
    ],
    "related": [
      "e06",
      "e07",
      "e08"
    ],
    "seoTitle": "M3 SHCS × 20 mm | WELTOQ",
    "seoDescription": "M3 SHCS × 20 mm · ISO 4762 / DIN 912. A Standard M3×20 SHCS (Socket Head Cap Screw) is a metric threaded fastener featuring a cylindrical head with an internal hexagonal (Allen) drive. It has a nomi…",
    "keywords": [
      "M3",
      "m3 shcs × 20 mm",
      "din-912",
      "fastener",
      "Socket Head Cap Screw",
      "ISO 4762 / DIN 912",
      "WELTOQ catalogue"
    ],
    "sample": false,
    "featured": false,
    "catalogPage": 7,
    "applications": [
      "Precision mechanical assemblies",
      "Electronics and electrical enclosures",
      "Robotics and automation equipment",
      "3D printers and prototyping machines",
      "Industrial machinery and fixtures"
    ]
  },
  {
    "id": "e10",
    "sku": "SHCS-M3X25",
    "name": "M3 SHCS × 25 mm",
    "slug": "m3-shcs-25",
    "category": "m3-fasteners",
    "shortDescription": "M3 SHCS × 25 mm · ISO 4762 / DIN 912",
    "fullDescription": "A Standard M3×25 SHCS (Socket Head Cap Screw) is a metric threaded fastener featuring a cylindrical head with an internal hexagonal (Allen) drive. It has a nominal thread diameter of 3 mm and a length of 25 mm, measured from the underside of the head to the tip. It is designed to provide secure clamping force and reliable fastening in mechanical assemblies, particularly where longer thread engagement is required.",
    "material": "Standard Material (STD)",
    "grade": "A4",
    "finish": "Standard (as supplied)",
    "diameter": "M3",
    "length": "25 mm",
    "threadType": "Metric coarse",
    "threadPitch": "0.5 mm",
    "standard": "ISO 4762 / DIN 912",
    "strength": "—",
    "propertyClass": "—",
    "fastenerType": "Socket Head Cap Screw",
    "remark": "—",
    "availableSizes": [
      "M3 × 25"
    ],
    "price": 7.5,
    "currency": "INR",
    "moq": 100,
    "stockStatus": "in-stock",
    "images": [
      "/products/catalog/shcs-m3x25.jpg"
    ],
    "modelPath": null,
    "specs": [
      {
        "label": "Fastener type",
        "value": "Socket Head Cap Screw"
      },
      {
        "label": "Standard",
        "value": "ISO 4762 / DIN 912"
      },
      {
        "label": "Thread diameter",
        "value": "M3 (3 mm)"
      },
      {
        "label": "Length",
        "value": "25 mm"
      },
      {
        "label": "Thread pitch",
        "value": "0.5 mm"
      },
      {
        "label": "Head diameter",
        "value": "5.5 mm"
      },
      {
        "label": "Head height",
        "value": "3.0 mm"
      },
      {
        "label": "Allen key size",
        "value": "2.5 mm"
      },
      {
        "label": "Drive type",
        "value": "Internal Hex"
      },
      {
        "label": "Material",
        "value": "Standard Material (STD)"
      },
      {
        "label": "Surface finish",
        "value": "Standard (as supplied)"
      },
      {
        "label": "Grade",
        "value": "A4"
      }
    ],
    "related": [
      "e06",
      "e07",
      "e08"
    ],
    "seoTitle": "M3 SHCS × 25 mm | WELTOQ",
    "seoDescription": "M3 SHCS × 25 mm · ISO 4762 / DIN 912. A Standard M3×25 SHCS (Socket Head Cap Screw) is a metric threaded fastener featuring a cylindrical head with an internal hexagonal (Allen) drive. It has a nomi…",
    "keywords": [
      "M3",
      "m3 shcs × 25 mm",
      "din-912",
      "fastener",
      "Socket Head Cap Screw",
      "ISO 4762 / DIN 912",
      "WELTOQ catalogue"
    ],
    "sample": false,
    "featured": false,
    "catalogPage": 8,
    "applications": [
      "Precision mechanical assemblies",
      "Electronics and electrical enclosures",
      "Robotics and automation equipment",
      "3D printers and prototyping machines",
      "Industrial machinery and fixtures"
    ]
  },
  {
    "id": "e11",
    "sku": "SHCS-M3X30",
    "name": "M3 SHCS × 30 mm",
    "slug": "m3-shcs-30",
    "category": "m3-fasteners",
    "shortDescription": "M3 SHCS × 30 mm · ISO 4762 / DIN 912",
    "fullDescription": "A Standard M3×30 SHCS (Socket Head Cap Screw) is a metric threaded fastener featuring a cylindrical head with an internal hexagonal (Allen) drive. It has a nominal thread diameter of 3 mm and a length of 30 mm, measured from the underside of the head to the tip. It is designed to provide secure clamping force and reliable fastening in mechanical assemblies, particularly where longer thread engagement is required.",
    "material": "Standard Material (STD)",
    "grade": "A4",
    "finish": "Standard (as supplied)",
    "diameter": "M3",
    "length": "30 mm",
    "threadType": "Metric coarse",
    "threadPitch": "0.5 mm",
    "standard": "ISO 4762 / DIN 912",
    "strength": "—",
    "propertyClass": "—",
    "fastenerType": "Socket Head Cap Screw",
    "remark": "—",
    "availableSizes": [
      "M3 × 30"
    ],
    "price": 8.2,
    "currency": "INR",
    "moq": 100,
    "stockStatus": "in-stock",
    "images": [
      "/products/catalog/shcs-m3x30.jpg"
    ],
    "modelPath": null,
    "specs": [
      {
        "label": "Fastener type",
        "value": "Socket Head Cap Screw"
      },
      {
        "label": "Standard",
        "value": "ISO 4762 / DIN 912"
      },
      {
        "label": "Thread diameter",
        "value": "M3 (3 mm)"
      },
      {
        "label": "Length",
        "value": "30 mm"
      },
      {
        "label": "Thread pitch",
        "value": "0.5 mm"
      },
      {
        "label": "Head diameter",
        "value": "5.5 mm"
      },
      {
        "label": "Head height",
        "value": "3.0 mm"
      },
      {
        "label": "Allen key size",
        "value": "2.5 mm"
      },
      {
        "label": "Drive type",
        "value": "Internal Hex"
      },
      {
        "label": "Material",
        "value": "Standard Material (STD)"
      },
      {
        "label": "Surface finish",
        "value": "Standard (as supplied)"
      },
      {
        "label": "Grade",
        "value": "A4"
      }
    ],
    "related": [
      "e06",
      "e07",
      "e08"
    ],
    "seoTitle": "M3 SHCS × 30 mm | WELTOQ",
    "seoDescription": "M3 SHCS × 30 mm · ISO 4762 / DIN 912. A Standard M3×30 SHCS (Socket Head Cap Screw) is a metric threaded fastener featuring a cylindrical head with an internal hexagonal (Allen) drive. It has a nomi…",
    "keywords": [
      "M3",
      "m3 shcs × 30 mm",
      "din-912",
      "fastener",
      "Socket Head Cap Screw",
      "ISO 4762 / DIN 912",
      "WELTOQ catalogue"
    ],
    "sample": false,
    "featured": false,
    "catalogPage": 9,
    "applications": [
      "Precision mechanical assemblies",
      "Electronics and electrical enclosures",
      "Robotics and automation equipment",
      "3D printers and prototyping machines",
      "Industrial machinery and fixtures"
    ]
  },
  {
    "id": "e12",
    "sku": "SHCS-M3X35",
    "name": "M3 SHCS × 35 mm",
    "slug": "m3-shcs-35",
    "category": "m3-fasteners",
    "shortDescription": "M3 SHCS × 35 mm · ISO 4762 / DIN 912",
    "fullDescription": "A Standard M3×35 SHCS (Socket Head Cap Screw) is a metric threaded fastener featuring a cylindrical head with an internal hexagonal (Allen) drive. It has a nominal thread diameter of 3 mm and a length of 35 mm, measured from the underside of the head to the tip. It is designed for secure fastening in mechanical assemblies where longer thread engagement and reliable clamping force are required.",
    "material": "Standard Material (STD)",
    "grade": "A4",
    "finish": "Standard (as supplied)",
    "diameter": "M3",
    "length": "35 mm",
    "threadType": "Metric coarse",
    "threadPitch": "0.5 mm",
    "standard": "ISO 4762 / DIN 912",
    "strength": "—",
    "propertyClass": "—",
    "fastenerType": "Socket Head Cap Screw",
    "remark": "—",
    "availableSizes": [
      "M3 × 35"
    ],
    "price": 8.9,
    "currency": "INR",
    "moq": 100,
    "stockStatus": "in-stock",
    "images": [
      "/products/catalog/shcs-m3x35.jpg"
    ],
    "modelPath": null,
    "specs": [
      {
        "label": "Fastener type",
        "value": "Socket Head Cap Screw"
      },
      {
        "label": "Standard",
        "value": "ISO 4762 / DIN 912"
      },
      {
        "label": "Thread diameter",
        "value": "M3 (3 mm)"
      },
      {
        "label": "Length",
        "value": "35 mm"
      },
      {
        "label": "Thread pitch",
        "value": "0.5 mm"
      },
      {
        "label": "Head diameter",
        "value": "5.5 mm"
      },
      {
        "label": "Head height",
        "value": "3.0 mm"
      },
      {
        "label": "Allen key size",
        "value": "2.5 mm"
      },
      {
        "label": "Drive type",
        "value": "Internal Hex"
      },
      {
        "label": "Material",
        "value": "Standard Material (STD)"
      },
      {
        "label": "Surface finish",
        "value": "Standard (as supplied)"
      },
      {
        "label": "Grade",
        "value": "A4"
      }
    ],
    "related": [
      "e06",
      "e07",
      "e08"
    ],
    "seoTitle": "M3 SHCS × 35 mm | WELTOQ",
    "seoDescription": "M3 SHCS × 35 mm · ISO 4762 / DIN 912. A Standard M3×35 SHCS (Socket Head Cap Screw) is a metric threaded fastener featuring a cylindrical head with an internal hexagonal (Allen) drive. It has a nomi…",
    "keywords": [
      "M3",
      "m3 shcs × 35 mm",
      "din-912",
      "fastener",
      "Socket Head Cap Screw",
      "ISO 4762 / DIN 912",
      "WELTOQ catalogue"
    ],
    "sample": false,
    "featured": false,
    "catalogPage": 10,
    "applications": [
      "Precision mechanical assemblies",
      "Electronics and electrical enclosures",
      "Robotics and automation equipment",
      "3D printers and prototyping machines",
      "Industrial machinery and fixtures"
    ]
  },
  {
    "id": "e21",
    "sku": "NUT-M3",
    "name": "M3 NUTS",
    "slug": "m3-nuts",
    "category": "m3-fasteners",
    "shortDescription": "M3 NUTS · ISO 4032 / DIN 934",
    "fullDescription": "A Standard M3 Hex Nut is a metric, six-sided threaded fastener designed to mate with an M3 screw or bolt. It features an internal metric thread and six external flat sides for tightening with a suitable wrench or spanner. It provides a reliable fastening solution for securing components in mechanical assemblies, electronics, robotics, and precision engineering applications.",
    "material": "Standard Material (STD)",
    "grade": "A4",
    "finish": "Standard (as supplied)",
    "diameter": "M3",
    "length": "—",
    "threadType": "Metric coarse",
    "threadPitch": "0.5 mm",
    "standard": "ISO 4032 / DIN 934",
    "strength": "—",
    "propertyClass": "—",
    "fastenerType": "Standard Hex Nut",
    "remark": "—",
    "availableSizes": [
      "M3"
    ],
    "price": 1.8,
    "currency": "INR",
    "moq": 100,
    "stockStatus": "in-stock",
    "images": [
      "/products/catalog/hex-nut-m3.jpg"
    ],
    "modelPath": null,
    "specs": [
      {
        "label": "Fastener type",
        "value": "Standard Hex Nut"
      },
      {
        "label": "Standard",
        "value": "ISO 4032 / DIN 934"
      },
      {
        "label": "Thread size",
        "value": "M3 (3 mm)"
      },
      {
        "label": "Thread pitch",
        "value": "0.5 mm"
      },
      {
        "label": "Across flats",
        "value": "5.5 mm"
      },
      {
        "label": "Nut thickness",
        "value": "2.4 mm"
      },
      {
        "label": "Nut type",
        "value": "Hex Nut (Full Nut)"
      },
      {
        "label": "Material",
        "value": "Standard Material (STD)"
      },
      {
        "label": "Surface finish",
        "value": "Standard (as supplied)"
      },
      {
        "label": "Grade",
        "value": "A4"
      }
    ],
    "related": [
      "e06",
      "e07",
      "e08"
    ],
    "seoTitle": "M3 NUTS | WELTOQ",
    "seoDescription": "M3 NUTS · ISO 4032 / DIN 934. A Standard M3 Hex Nut is a metric, six-sided threaded fastener designed to mate with an M3 screw or bolt. It features an internal metric thread and six external…",
    "keywords": [
      "M3",
      "m3 nuts",
      "din-934",
      "fastener",
      "Standard Hex Nut",
      "ISO 4032 / DIN 934",
      "WELTOQ catalogue"
    ],
    "sample": false,
    "featured": false,
    "catalogPage": 38,
    "applications": [
      "Securing M3 screws and bolts",
      "General mechanical assemblies",
      "Electronics and small enclosures",
      "Robotics, drones, and automation systems",
      "3D printers and prototype equipment"
    ]
  },
  {
    "id": "e24",
    "sku": "SHCS-M4X10",
    "name": "M4 SHCS × 10 mm",
    "slug": "m4-shcs-10",
    "category": "m4-fasteners",
    "shortDescription": "M4 SHCS × 10 mm · ISO 4762 / DIN 912",
    "fullDescription": "A Standard M4×10 SHCS (Socket Head Cap Screw) is a metric threaded fastener featuring a cylindrical head with an internal hexagonal (Allen) drive. It has a nominal thread diameter of 4 mm and a length of 10 mm, measured from the underside of the head to the tip. It provides reliable clamping force and secure fastening in mechanical assemblies, machinery, and precision engineering applications.",
    "material": "Standard Material (STD)",
    "grade": "A4-80",
    "finish": "Standard (as supplied)",
    "diameter": "M4",
    "length": "10 mm",
    "threadType": "Metric coarse",
    "threadPitch": "0.7 mm",
    "standard": "ISO 4762 / DIN 912",
    "strength": "—",
    "propertyClass": "—",
    "fastenerType": "Socket Head Cap Screw",
    "remark": "—",
    "availableSizes": [
      "M4 × 10"
    ],
    "price": 5.8,
    "currency": "INR",
    "moq": 100,
    "stockStatus": "in-stock",
    "images": [
      "/products/catalog/shcs-m4x10.jpg"
    ],
    "modelPath": null,
    "specs": [
      {
        "label": "Fastener type",
        "value": "Socket Head Cap Screw"
      },
      {
        "label": "Standard",
        "value": "ISO 4762 / DIN 912"
      },
      {
        "label": "Thread diameter",
        "value": "M4 (4 mm)"
      },
      {
        "label": "Length",
        "value": "10 mm"
      },
      {
        "label": "Thread pitch",
        "value": "0.7 mm"
      },
      {
        "label": "Head diameter",
        "value": "7.0 mm"
      },
      {
        "label": "Head height",
        "value": "4.0 mm"
      },
      {
        "label": "Allen key size",
        "value": "3.0 mm"
      },
      {
        "label": "Drive type",
        "value": "Internal Hex"
      },
      {
        "label": "Material",
        "value": "Standard Material (STD)"
      },
      {
        "label": "Surface finish",
        "value": "Standard (as supplied)"
      },
      {
        "label": "Grade",
        "value": "A4-80"
      }
    ],
    "related": [
      "e25",
      "e26",
      "e27"
    ],
    "seoTitle": "M4 SHCS × 10 mm | WELTOQ",
    "seoDescription": "M4 SHCS × 10 mm · ISO 4762 / DIN 912. A Standard M4×10 SHCS (Socket Head Cap Screw) is a metric threaded fastener featuring a cylindrical head with an internal hexagonal (Allen) drive. It has a nomi…",
    "keywords": [
      "M4",
      "m4 shcs × 10 mm",
      "din-912",
      "fastener",
      "Socket Head Cap Screw",
      "ISO 4762 / DIN 912",
      "WELTOQ catalogue"
    ],
    "sample": false,
    "featured": false,
    "catalogPage": 11,
    "applications": [
      "Precision mechanical assemblies",
      "Electronics and electrical enclosures",
      "Robotics and automation equipment",
      "3D printers and prototyping machines",
      "Industrial machinery and fixtures"
    ]
  },
  {
    "id": "e25",
    "sku": "SHCS-M4X12",
    "name": "M4 SHCS × 12 mm",
    "slug": "m4-shcs-12",
    "category": "m4-fasteners",
    "shortDescription": "M4 SHCS × 12 mm · ISO 4762 / DIN 912",
    "fullDescription": "A Standard M4×12 SHCS (Socket Head Cap Screw) is a metric threaded fastener featuring a cylindrical head with an internal hexagonal (Allen) drive. It has a nominal thread diameter of 4 mm and a length of 12 mm, measured from the underside of the head to the tip. It provides reliable clamping force and secure fastening in mechanical assemblies, machinery, and precision engineering applications.",
    "material": "Standard Material (STD)",
    "grade": "A4-80",
    "finish": "Standard (as supplied)",
    "diameter": "M4",
    "length": "12 mm",
    "threadType": "Metric coarse",
    "threadPitch": "0.7 mm",
    "standard": "ISO 4762 / DIN 912",
    "strength": "—",
    "propertyClass": "—",
    "fastenerType": "Socket Head Cap Screw",
    "remark": "—",
    "availableSizes": [
      "M4 × 12"
    ],
    "price": 6.1,
    "currency": "INR",
    "moq": 100,
    "stockStatus": "in-stock",
    "images": [
      "/products/catalog/shcs-m4x12.jpg"
    ],
    "modelPath": null,
    "specs": [
      {
        "label": "Fastener type",
        "value": "Socket Head Cap Screw"
      },
      {
        "label": "Standard",
        "value": "ISO 4762 / DIN 912"
      },
      {
        "label": "Thread diameter",
        "value": "M4 (4 mm)"
      },
      {
        "label": "Length",
        "value": "12 mm"
      },
      {
        "label": "Thread pitch",
        "value": "0.7 mm"
      },
      {
        "label": "Head diameter",
        "value": "7.0 mm"
      },
      {
        "label": "Head height",
        "value": "4.0 mm"
      },
      {
        "label": "Allen key size",
        "value": "3.0 mm"
      },
      {
        "label": "Drive type",
        "value": "Internal Hex"
      },
      {
        "label": "Material",
        "value": "Standard Material (STD)"
      },
      {
        "label": "Surface finish",
        "value": "Standard (as supplied)"
      },
      {
        "label": "Grade",
        "value": "A4-80"
      }
    ],
    "related": [
      "e24",
      "e26",
      "e27"
    ],
    "seoTitle": "M4 SHCS × 12 mm | WELTOQ",
    "seoDescription": "M4 SHCS × 12 mm · ISO 4762 / DIN 912. A Standard M4×12 SHCS (Socket Head Cap Screw) is a metric threaded fastener featuring a cylindrical head with an internal hexagonal (Allen) drive. It has a nomi…",
    "keywords": [
      "M4",
      "m4 shcs × 12 mm",
      "din-912",
      "fastener",
      "Socket Head Cap Screw",
      "ISO 4762 / DIN 912",
      "WELTOQ catalogue"
    ],
    "sample": false,
    "featured": false,
    "catalogPage": 12,
    "applications": [
      "Precision mechanical assemblies",
      "Electronics and electrical enclosures",
      "Robotics and automation equipment",
      "3D printers and prototyping machines",
      "Industrial machinery and fixtures"
    ]
  },
  {
    "id": "e26",
    "sku": "SHCS-M4X16",
    "name": "M4 SHCS × 16 mm",
    "slug": "m4-shcs-16",
    "category": "m4-fasteners",
    "shortDescription": "M4 SHCS × 16 mm · ISO 4762 / DIN 912",
    "fullDescription": "A Standard M4×16 SHCS (Socket Head Cap Screw) is a metric threaded fastener featuring a cylindrical head with an internal hexagonal (Allen) drive. It has a nominal thread diameter of 4 mm and a length of 16 mm, measured from the underside of the head to the tip. It provides reliable clamping force and secure fastening in mechanical assemblies, machinery, and precision engineering applications.",
    "material": "Standard Material (STD)",
    "grade": "A4-80",
    "finish": "Standard (as supplied)",
    "diameter": "M4",
    "length": "16 mm",
    "threadType": "Metric coarse",
    "threadPitch": "0.7 mm",
    "standard": "ISO 4762 / DIN 912",
    "strength": "—",
    "propertyClass": "—",
    "fastenerType": "Socket Head Cap Screw",
    "remark": "—",
    "availableSizes": [
      "M4 × 16"
    ],
    "price": 6.7,
    "currency": "INR",
    "moq": 100,
    "stockStatus": "low-stock",
    "images": [
      "/products/catalog/shcs-m4x16.jpg"
    ],
    "modelPath": null,
    "specs": [
      {
        "label": "Fastener type",
        "value": "Socket Head Cap Screw"
      },
      {
        "label": "Standard",
        "value": "ISO 4762 / DIN 912"
      },
      {
        "label": "Thread diameter",
        "value": "M4 (4 mm)"
      },
      {
        "label": "Length",
        "value": "16 mm"
      },
      {
        "label": "Thread pitch",
        "value": "0.7 mm"
      },
      {
        "label": "Head diameter",
        "value": "7.0 mm"
      },
      {
        "label": "Head height",
        "value": "4.0 mm"
      },
      {
        "label": "Allen key size",
        "value": "3.0 mm"
      },
      {
        "label": "Drive type",
        "value": "Internal Hex"
      },
      {
        "label": "Material",
        "value": "Standard Material (STD)"
      },
      {
        "label": "Surface finish",
        "value": "Standard (as supplied)"
      },
      {
        "label": "Grade",
        "value": "A4-80"
      }
    ],
    "related": [
      "e24",
      "e25",
      "e27"
    ],
    "seoTitle": "M4 SHCS × 16 mm | WELTOQ",
    "seoDescription": "M4 SHCS × 16 mm · ISO 4762 / DIN 912. A Standard M4×16 SHCS (Socket Head Cap Screw) is a metric threaded fastener featuring a cylindrical head with an internal hexagonal (Allen) drive. It has a nomi…",
    "keywords": [
      "M4",
      "m4 shcs × 16 mm",
      "din-912",
      "fastener",
      "Socket Head Cap Screw",
      "ISO 4762 / DIN 912",
      "WELTOQ catalogue"
    ],
    "sample": false,
    "featured": true,
    "catalogPage": 13,
    "applications": [
      "Precision mechanical assemblies",
      "Electronics and electrical enclosures",
      "Robotics and automation equipment",
      "3D printers and prototyping machines",
      "Industrial machinery and fixtures"
    ]
  },
  {
    "id": "e27",
    "sku": "SHCS-M4X20",
    "name": "M4 SHCS × 20 mm",
    "slug": "m4-shcs-20",
    "category": "m4-fasteners",
    "shortDescription": "M4 SHCS × 20 mm · ISO 4762 / DIN 912",
    "fullDescription": "A Standard M4×20 SHCS (Socket Head Cap Screw) is a metric threaded fastener featuring a cylindrical head with an internal hexagonal (Allen) drive. It has a nominal thread diameter of 4 mm and a length of 20 mm, measured from the underside of the head to the tip. It provides reliable clamping force and secure fastening in mechanical assemblies, machinery, and precision engineering applications.",
    "material": "Standard Material (STD)",
    "grade": "A4-80",
    "finish": "Standard (as supplied)",
    "diameter": "M4",
    "length": "20 mm",
    "threadType": "Metric coarse",
    "threadPitch": "0.7 mm",
    "standard": "ISO 4762 / DIN 912",
    "strength": "—",
    "propertyClass": "—",
    "fastenerType": "Socket Head Cap Screw",
    "remark": "—",
    "availableSizes": [
      "M4 × 20"
    ],
    "price": 7.3,
    "currency": "INR",
    "moq": 100,
    "stockStatus": "in-stock",
    "images": [
      "/products/catalog/shcs-m4x20.jpg"
    ],
    "modelPath": null,
    "specs": [
      {
        "label": "Fastener type",
        "value": "Socket Head Cap Screw"
      },
      {
        "label": "Standard",
        "value": "ISO 4762 / DIN 912"
      },
      {
        "label": "Thread diameter",
        "value": "M4 (4 mm)"
      },
      {
        "label": "Length",
        "value": "20 mm"
      },
      {
        "label": "Thread pitch",
        "value": "0.7 mm"
      },
      {
        "label": "Head diameter",
        "value": "7.0 mm"
      },
      {
        "label": "Head height",
        "value": "4.0 mm"
      },
      {
        "label": "Allen key size",
        "value": "3.0 mm"
      },
      {
        "label": "Drive type",
        "value": "Internal Hex"
      },
      {
        "label": "Material",
        "value": "Standard Material (STD)"
      },
      {
        "label": "Surface finish",
        "value": "Standard (as supplied)"
      },
      {
        "label": "Grade",
        "value": "A4-80"
      }
    ],
    "related": [
      "e24",
      "e25",
      "e26"
    ],
    "seoTitle": "M4 SHCS × 20 mm | WELTOQ",
    "seoDescription": "M4 SHCS × 20 mm · ISO 4762 / DIN 912. A Standard M4×20 SHCS (Socket Head Cap Screw) is a metric threaded fastener featuring a cylindrical head with an internal hexagonal (Allen) drive. It has a nomi…",
    "keywords": [
      "M4",
      "m4 shcs × 20 mm",
      "din-912",
      "fastener",
      "Socket Head Cap Screw",
      "ISO 4762 / DIN 912",
      "WELTOQ catalogue"
    ],
    "sample": false,
    "featured": false,
    "catalogPage": 14,
    "applications": [
      "Precision mechanical assemblies",
      "Electronics and electrical enclosures",
      "Robotics and automation equipment",
      "3D printers and prototyping machines",
      "Industrial machinery and fixtures"
    ]
  },
  {
    "id": "e28",
    "sku": "SHCS-M4X25",
    "name": "M4 SHCS × 25 mm",
    "slug": "m4-shcs-25",
    "category": "m4-fasteners",
    "shortDescription": "M4 SHCS × 25 mm · ISO 4762 / DIN 912",
    "fullDescription": "A Standard M4×25 SHCS (Socket Head Cap Screw) is a metric threaded fastener featuring a cylindrical head with an internal hexagonal (Allen) drive. It has a nominal thread diameter of 4 mm and a length of 25 mm, measured from the underside of the head to the tip. It provides reliable clamping force and secure fastening in mechanical assemblies where longer thread engagement is required.",
    "material": "Standard Material (STD)",
    "grade": "A4-80",
    "finish": "Standard (as supplied)",
    "diameter": "M4",
    "length": "25 mm",
    "threadType": "Metric coarse",
    "threadPitch": "0.7 mm",
    "standard": "ISO 4762 / DIN 912",
    "strength": "—",
    "propertyClass": "—",
    "fastenerType": "Socket Head Cap Screw",
    "remark": "—",
    "availableSizes": [
      "M4 × 25"
    ],
    "price": 8.1,
    "currency": "INR",
    "moq": 100,
    "stockStatus": "in-stock",
    "images": [
      "/products/catalog/shcs-m4x25.jpg"
    ],
    "modelPath": null,
    "specs": [
      {
        "label": "Fastener type",
        "value": "Socket Head Cap Screw"
      },
      {
        "label": "Standard",
        "value": "ISO 4762 / DIN 912"
      },
      {
        "label": "Thread diameter",
        "value": "M4 (4 mm)"
      },
      {
        "label": "Length",
        "value": "25 mm"
      },
      {
        "label": "Thread pitch",
        "value": "0.7 mm"
      },
      {
        "label": "Head diameter",
        "value": "7.0 mm"
      },
      {
        "label": "Head height",
        "value": "4.0 mm"
      },
      {
        "label": "Allen key size",
        "value": "3.0 mm"
      },
      {
        "label": "Drive type",
        "value": "Internal Hex"
      },
      {
        "label": "Material",
        "value": "Standard Material (STD)"
      },
      {
        "label": "Surface finish",
        "value": "Standard (as supplied)"
      },
      {
        "label": "Grade",
        "value": "A4-80"
      }
    ],
    "related": [
      "e24",
      "e25",
      "e26"
    ],
    "seoTitle": "M4 SHCS × 25 mm | WELTOQ",
    "seoDescription": "M4 SHCS × 25 mm · ISO 4762 / DIN 912. A Standard M4×25 SHCS (Socket Head Cap Screw) is a metric threaded fastener featuring a cylindrical head with an internal hexagonal (Allen) drive. It has a nomi…",
    "keywords": [
      "M4",
      "m4 shcs × 25 mm",
      "din-912",
      "fastener",
      "Socket Head Cap Screw",
      "ISO 4762 / DIN 912",
      "WELTOQ catalogue"
    ],
    "sample": false,
    "featured": false,
    "catalogPage": 15,
    "applications": [
      "Precision mechanical assemblies",
      "Electronics and electrical enclosures",
      "Robotics and automation equipment",
      "3D printers and prototyping machines",
      "Industrial machinery and fixtures"
    ]
  },
  {
    "id": "e29",
    "sku": "SHCS-M4X30",
    "name": "M4 SHCS × 30 mm",
    "slug": "m4-shcs-30",
    "category": "m4-fasteners",
    "shortDescription": "M4 SHCS × 30 mm · ISO 4762 / DIN 912",
    "fullDescription": "A Standard M4×30 SHCS (Socket Head Cap Screw) is a metric threaded fastener featuring a cylindrical head with an internal hexagonal (Allen) drive. It has a nominal thread diameter of 4 mm and a length of 30 mm, measured from the underside of the head to the tip. It is designed to provide secure clamping force and reliable fastening in mechanical assemblies requiring longer thread engagement.",
    "material": "Standard Material (STD)",
    "grade": "A4-80",
    "finish": "Standard (as supplied)",
    "diameter": "M4",
    "length": "30 mm",
    "threadType": "Metric coarse",
    "threadPitch": "0.7 mm",
    "standard": "ISO 4762 / DIN 912",
    "strength": "—",
    "propertyClass": "—",
    "fastenerType": "Socket Head Cap Screw",
    "remark": "—",
    "availableSizes": [
      "M4 × 30"
    ],
    "price": 8.8,
    "currency": "INR",
    "moq": 100,
    "stockStatus": "in-stock",
    "images": [
      "/products/catalog/shcs-m4x30.jpg"
    ],
    "modelPath": null,
    "specs": [
      {
        "label": "Fastener type",
        "value": "Socket Head Cap Screw"
      },
      {
        "label": "Standard",
        "value": "ISO 4762 / DIN 912"
      },
      {
        "label": "Thread diameter",
        "value": "M4 (4 mm)"
      },
      {
        "label": "Length",
        "value": "30 mm"
      },
      {
        "label": "Thread pitch",
        "value": "0.7 mm"
      },
      {
        "label": "Head diameter",
        "value": "7.0 mm"
      },
      {
        "label": "Head height",
        "value": "4.0 mm"
      },
      {
        "label": "Allen key size",
        "value": "3.0 mm"
      },
      {
        "label": "Drive type",
        "value": "Internal Hex"
      },
      {
        "label": "Material",
        "value": "Standard Material (STD)"
      },
      {
        "label": "Surface finish",
        "value": "Standard (as supplied)"
      },
      {
        "label": "Grade",
        "value": "A4-80"
      }
    ],
    "related": [
      "e24",
      "e25",
      "e26"
    ],
    "seoTitle": "M4 SHCS × 30 mm | WELTOQ",
    "seoDescription": "M4 SHCS × 30 mm · ISO 4762 / DIN 912. A Standard M4×30 SHCS (Socket Head Cap Screw) is a metric threaded fastener featuring a cylindrical head with an internal hexagonal (Allen) drive. It has a nomi…",
    "keywords": [
      "M4",
      "m4 shcs × 30 mm",
      "din-912",
      "fastener",
      "Socket Head Cap Screw",
      "ISO 4762 / DIN 912",
      "WELTOQ catalogue"
    ],
    "sample": false,
    "featured": false,
    "catalogPage": 16,
    "applications": [
      "Precision mechanical assemblies",
      "Electronics and electrical enclosures",
      "Robotics and automation equipment",
      "3D printers and prototyping machines",
      "Industrial machinery and fixtures"
    ]
  },
  {
    "id": "e30",
    "sku": "SHCS-M4X35",
    "name": "M4 SHCS × 35 mm",
    "slug": "m4-shcs-35",
    "category": "m4-fasteners",
    "shortDescription": "M4 SHCS × 35 mm · ISO 4762 / DIN 912",
    "fullDescription": "A Standard M4×35 SHCS (Socket Head Cap Screw) is a metric threaded fastener featuring a cylindrical head with an internal hexagonal (Allen) drive. It has a nominal thread diameter of 4 mm and a length of 35 mm, measured from the underside of the head to the tip. It is designed to provide secure clamping force and reliable fastening in mechanical assemblies requiring longer thread engagement.",
    "material": "Standard Material (STD)",
    "grade": "A4-80",
    "finish": "Standard (as supplied)",
    "diameter": "M4",
    "length": "35 mm",
    "threadType": "Metric coarse",
    "threadPitch": "0.7 mm",
    "standard": "ISO 4762 / DIN 912",
    "strength": "—",
    "propertyClass": "—",
    "fastenerType": "Socket Head Cap Screw",
    "remark": "—",
    "availableSizes": [
      "M4 × 35"
    ],
    "price": 9.6,
    "currency": "INR",
    "moq": 100,
    "stockStatus": "in-stock",
    "images": [
      "/products/catalog/shcs-m4x35.jpg"
    ],
    "modelPath": null,
    "specs": [
      {
        "label": "Fastener type",
        "value": "Socket Head Cap Screw"
      },
      {
        "label": "Standard",
        "value": "ISO 4762 / DIN 912"
      },
      {
        "label": "Thread diameter",
        "value": "M4 (4 mm)"
      },
      {
        "label": "Length",
        "value": "35 mm"
      },
      {
        "label": "Thread pitch",
        "value": "0.7 mm"
      },
      {
        "label": "Head diameter",
        "value": "7.0 mm"
      },
      {
        "label": "Head height",
        "value": "4.0 mm"
      },
      {
        "label": "Allen key size",
        "value": "3.0 mm"
      },
      {
        "label": "Drive type",
        "value": "Internal Hex"
      },
      {
        "label": "Material",
        "value": "Standard Material (STD)"
      },
      {
        "label": "Surface finish",
        "value": "Standard (as supplied)"
      },
      {
        "label": "Grade",
        "value": "A4-80"
      }
    ],
    "related": [
      "e24",
      "e25",
      "e26"
    ],
    "seoTitle": "M4 SHCS × 35 mm | WELTOQ",
    "seoDescription": "M4 SHCS × 35 mm · ISO 4762 / DIN 912. A Standard M4×35 SHCS (Socket Head Cap Screw) is a metric threaded fastener featuring a cylindrical head with an internal hexagonal (Allen) drive. It has a nomi…",
    "keywords": [
      "M4",
      "m4 shcs × 35 mm",
      "din-912",
      "fastener",
      "Socket Head Cap Screw",
      "ISO 4762 / DIN 912",
      "WELTOQ catalogue"
    ],
    "sample": false,
    "featured": false,
    "catalogPage": 17,
    "applications": [
      "Precision mechanical assemblies",
      "Electronics and electrical enclosures",
      "Robotics and automation equipment",
      "3D printers and prototyping machines",
      "Industrial machinery and fixtures"
    ]
  },
  {
    "id": "e39",
    "sku": "NUT-M4-RH",
    "name": "RH THREAD NUTS M4",
    "slug": "rh-thread-nuts-m4",
    "category": "m4-fasteners",
    "shortDescription": "RH THREAD NUTS M4 · ISO 4032 / DIN 934",
    "fullDescription": "A Standard M4 Hex Nut is a metric, six-sided threaded fastener designed to mate with an M4 screw or bolt. It features an internal metric thread and six external flat sides for tightening with a suitable wrench or spanner. It provides a reliable fastening solution for securing components in mechanical assemblies, machinery, electronics, robotics, and precision engineering applications.",
    "material": "Standard Material (STD)",
    "grade": "A4",
    "finish": "Standard (as supplied)",
    "diameter": "M4",
    "length": "—",
    "threadType": "Metric coarse",
    "threadPitch": "0.7 mm",
    "standard": "ISO 4032 / DIN 934",
    "strength": "—",
    "propertyClass": "—",
    "fastenerType": "Standard Hex Nut",
    "remark": "—",
    "availableSizes": [
      "M4"
    ],
    "price": 2.2,
    "currency": "INR",
    "moq": 100,
    "stockStatus": "low-stock",
    "images": [
      "/products/catalog/hex-nut-m4.jpg"
    ],
    "modelPath": null,
    "specs": [
      {
        "label": "Fastener type",
        "value": "Standard Hex Nut"
      },
      {
        "label": "Standard",
        "value": "ISO 4032 / DIN 934"
      },
      {
        "label": "Thread size",
        "value": "M4 (4 mm)"
      },
      {
        "label": "Thread pitch",
        "value": "0.7 mm"
      },
      {
        "label": "Across flats",
        "value": "7.0 mm"
      },
      {
        "label": "Nut thickness",
        "value": "3.2 mm"
      },
      {
        "label": "Nut type",
        "value": "Hex Nut (Full Nut)"
      },
      {
        "label": "Material",
        "value": "Standard Material (STD)"
      },
      {
        "label": "Surface finish",
        "value": "Standard (as supplied)"
      },
      {
        "label": "Grade",
        "value": "A4"
      }
    ],
    "related": [
      "e24",
      "e25",
      "e26"
    ],
    "seoTitle": "RH THREAD NUTS M4 | WELTOQ",
    "seoDescription": "RH THREAD NUTS M4 · ISO 4032 / DIN 934. A Standard M4 Hex Nut is a metric, six-sided threaded fastener designed to mate with an M4 screw or bolt. It features an internal metric thread and six external…",
    "keywords": [
      "M4",
      "rh thread nuts m4",
      "din-934",
      "fastener",
      "Standard Hex Nut",
      "ISO 4032 / DIN 934",
      "WELTOQ catalogue"
    ],
    "sample": false,
    "featured": false,
    "catalogPage": 39,
    "applications": [
      "Securing M4 screws and bolts",
      "General mechanical assemblies",
      "Electronics and electrical enclosures",
      "Robotics, automation, and motion systems",
      "3D printers and prototyping equipment"
    ]
  },
  {
    "id": "e46",
    "sku": "SHCS-M6X10",
    "name": "M6 SHCS × 10 mm",
    "slug": "m6-shcs-10",
    "category": "m6-fasteners",
    "shortDescription": "M6 SHCS × 10 mm · ISO 4762 / DIN 912",
    "fullDescription": "A Standard M6×10 SHCS (Socket Head Cap Screw) is a metric threaded fastener featuring a cylindrical head with an internal hexagonal (Allen) drive. It has a nominal thread diameter of 6 mm and a length of 10 mm, measured from the underside of the head to the tip. It provides reliable clamping force and secure fastening in mechanical assemblies, machinery, and industrial applications.",
    "material": "Standard Material (STD)",
    "grade": "A4-80",
    "finish": "Standard (as supplied)",
    "diameter": "M6",
    "length": "10 mm",
    "threadType": "Metric coarse",
    "threadPitch": "1.0 mm",
    "standard": "ISO 4762 / DIN 912",
    "strength": "—",
    "propertyClass": "—",
    "fastenerType": "Socket Head Cap Screw",
    "remark": "—",
    "availableSizes": [
      "M6 × 10"
    ],
    "price": 11.5,
    "currency": "INR",
    "moq": 100,
    "stockStatus": "in-stock",
    "images": [
      "/products/catalog/shcs-m6x10.jpg"
    ],
    "modelPath": null,
    "specs": [
      {
        "label": "Fastener type",
        "value": "Socket Head Cap Screw"
      },
      {
        "label": "Standard",
        "value": "ISO 4762 / DIN 912"
      },
      {
        "label": "Thread diameter",
        "value": "M6 (6 mm)"
      },
      {
        "label": "Length",
        "value": "10 mm"
      },
      {
        "label": "Thread pitch",
        "value": "1.0 mm"
      },
      {
        "label": "Head diameter",
        "value": "10.0 mm"
      },
      {
        "label": "Head height",
        "value": "6.0 mm"
      },
      {
        "label": "Allen key size",
        "value": "5.0 mm"
      },
      {
        "label": "Drive type",
        "value": "Internal Hex"
      },
      {
        "label": "Material",
        "value": "Standard Material (STD)"
      },
      {
        "label": "Surface finish",
        "value": "Standard (as supplied)"
      },
      {
        "label": "Grade",
        "value": "A4-80"
      }
    ],
    "related": [
      "e47",
      "e48",
      "e49"
    ],
    "seoTitle": "M6 SHCS × 10 mm | WELTOQ",
    "seoDescription": "M6 SHCS × 10 mm · ISO 4762 / DIN 912. A Standard M6×10 SHCS (Socket Head Cap Screw) is a metric threaded fastener featuring a cylindrical head with an internal hexagonal (Allen) drive. It has a nomi…",
    "keywords": [
      "M6",
      "m6 shcs × 10 mm",
      "din-912",
      "fastener",
      "Socket Head Cap Screw",
      "ISO 4762 / DIN 912",
      "WELTOQ catalogue"
    ],
    "sample": false,
    "featured": false,
    "catalogPage": 18,
    "applications": [
      "Precision mechanical assemblies",
      "Electronics and electrical enclosures",
      "Robotics and automation equipment",
      "3D printers and prototyping machines",
      "Industrial machinery and fixtures"
    ]
  },
  {
    "id": "e47",
    "sku": "SHCS-M6X12",
    "name": "M6 SHCS × 12 mm",
    "slug": "m6-shcs-12",
    "category": "m6-fasteners",
    "shortDescription": "M6 SHCS × 12 mm · ISO 4762 / DIN 912",
    "fullDescription": "A Standard M6×12 SHCS (Socket Head Cap Screw) is a metric threaded fastener featuring a cylindrical head with an internal hexagonal (Allen) drive. It has a nominal thread diameter of 6 mm and a length of 12 mm, measured from the underside of the head to the tip. It provides reliable clamping force and secure fastening in mechanical assemblies, machinery, and industrial applications.",
    "material": "Standard Material (STD)",
    "grade": "A4-80",
    "finish": "Standard (as supplied)",
    "diameter": "M6",
    "length": "12 mm",
    "threadType": "Metric coarse",
    "threadPitch": "1.0 mm",
    "standard": "ISO 4762 / DIN 912",
    "strength": "—",
    "propertyClass": "—",
    "fastenerType": "Socket Head Cap Screw",
    "remark": "—",
    "availableSizes": [
      "M6 × 12"
    ],
    "price": 11.8,
    "currency": "INR",
    "moq": 100,
    "stockStatus": "in-stock",
    "images": [
      "/products/catalog/shcs-m6x12.jpg"
    ],
    "modelPath": null,
    "specs": [
      {
        "label": "Fastener type",
        "value": "Socket Head Cap Screw"
      },
      {
        "label": "Standard",
        "value": "ISO 4762 / DIN 912"
      },
      {
        "label": "Thread diameter",
        "value": "M6 (6 mm)"
      },
      {
        "label": "Length",
        "value": "12 mm"
      },
      {
        "label": "Thread pitch",
        "value": "1.0 mm"
      },
      {
        "label": "Head diameter",
        "value": "10.0 mm"
      },
      {
        "label": "Head height",
        "value": "6.0 mm"
      },
      {
        "label": "Allen key size",
        "value": "5.0 mm"
      },
      {
        "label": "Drive type",
        "value": "Internal Hex"
      },
      {
        "label": "Material",
        "value": "Standard Material (STD)"
      },
      {
        "label": "Surface finish",
        "value": "Standard (as supplied)"
      },
      {
        "label": "Grade",
        "value": "A4-80"
      }
    ],
    "related": [
      "e46",
      "e48",
      "e49"
    ],
    "seoTitle": "M6 SHCS × 12 mm | WELTOQ",
    "seoDescription": "M6 SHCS × 12 mm · ISO 4762 / DIN 912. A Standard M6×12 SHCS (Socket Head Cap Screw) is a metric threaded fastener featuring a cylindrical head with an internal hexagonal (Allen) drive. It has a nomi…",
    "keywords": [
      "M6",
      "m6 shcs × 12 mm",
      "din-912",
      "fastener",
      "Socket Head Cap Screw",
      "ISO 4762 / DIN 912",
      "WELTOQ catalogue"
    ],
    "sample": false,
    "featured": false,
    "catalogPage": 19,
    "applications": [
      "Precision mechanical assemblies",
      "Electronics and electrical enclosures",
      "Robotics and automation equipment",
      "3D printers and prototyping machines",
      "Industrial machinery and fixtures"
    ]
  },
  {
    "id": "e48",
    "sku": "SHCS-M6X16",
    "name": "M6 SHCS × 16 mm",
    "slug": "m6-shcs-16",
    "category": "m6-fasteners",
    "shortDescription": "M6 SHCS × 16 mm · ISO 4762 / DIN 912",
    "fullDescription": "A Standard M6×16 SHCS (Socket Head Cap Screw) is a metric threaded fastener featuring a cylindrical head with an internal hexagonal (Allen) drive. It has a nominal thread diameter of 6 mm and a length of 16 mm, measured from the underside of the head to the tip. It provides reliable clamping force and secure fastening in mechanical assemblies, machinery, and industrial applications.",
    "material": "Standard Material (STD)",
    "grade": "A4-80",
    "finish": "Standard (as supplied)",
    "diameter": "M6",
    "length": "16 mm",
    "threadType": "Metric coarse",
    "threadPitch": "1.0 mm",
    "standard": "ISO 4762 / DIN 912",
    "strength": "—",
    "propertyClass": "—",
    "fastenerType": "Socket Head Cap Screw",
    "remark": "—",
    "availableSizes": [
      "M6 × 16"
    ],
    "price": 12.4,
    "currency": "INR",
    "moq": 100,
    "stockStatus": "in-stock",
    "images": [
      "/products/catalog/shcs-m6x16.jpg"
    ],
    "modelPath": null,
    "specs": [
      {
        "label": "Fastener type",
        "value": "Socket Head Cap Screw"
      },
      {
        "label": "Standard",
        "value": "ISO 4762 / DIN 912"
      },
      {
        "label": "Thread diameter",
        "value": "M6 (6 mm)"
      },
      {
        "label": "Length",
        "value": "16 mm"
      },
      {
        "label": "Thread pitch",
        "value": "1.0 mm"
      },
      {
        "label": "Head diameter",
        "value": "10.0 mm"
      },
      {
        "label": "Head height",
        "value": "6.0 mm"
      },
      {
        "label": "Allen key size",
        "value": "5.0 mm"
      },
      {
        "label": "Drive type",
        "value": "Internal Hex"
      },
      {
        "label": "Material",
        "value": "Standard Material (STD)"
      },
      {
        "label": "Surface finish",
        "value": "Standard (as supplied)"
      },
      {
        "label": "Grade",
        "value": "A4-80"
      }
    ],
    "related": [
      "e46",
      "e47",
      "e49"
    ],
    "seoTitle": "M6 SHCS × 16 mm | WELTOQ",
    "seoDescription": "M6 SHCS × 16 mm · ISO 4762 / DIN 912. A Standard M6×16 SHCS (Socket Head Cap Screw) is a metric threaded fastener featuring a cylindrical head with an internal hexagonal (Allen) drive. It has a nomi…",
    "keywords": [
      "M6",
      "m6 shcs × 16 mm",
      "din-912",
      "fastener",
      "Socket Head Cap Screw",
      "ISO 4762 / DIN 912",
      "WELTOQ catalogue"
    ],
    "sample": false,
    "featured": true,
    "catalogPage": 20,
    "applications": [
      "Precision mechanical assemblies",
      "Electronics and electrical enclosures",
      "Robotics and automation equipment",
      "3D printers and prototyping machines",
      "Industrial machinery and fixtures"
    ]
  },
  {
    "id": "e49",
    "sku": "SHCS-M6X20",
    "name": "M6 SHCS × 20 mm",
    "slug": "m6-shcs-20",
    "category": "m6-fasteners",
    "shortDescription": "M6 SHCS × 20 mm · ISO 4762 / DIN 912",
    "fullDescription": "A Standard M6×20 SHCS (Socket Head Cap Screw) is a metric threaded fastener featuring a cylindrical head with an internal hexagonal (Allen) drive. It has a nominal thread diameter of 6 mm and a length of 20 mm, measured from the underside of the head to the tip. It provides reliable clamping force and secure fastening in mechanical assemblies, machinery, and industrial applications.",
    "material": "Standard Material (STD)",
    "grade": "A4-80",
    "finish": "Standard (as supplied)",
    "diameter": "M6",
    "length": "20 mm",
    "threadType": "Metric coarse",
    "threadPitch": "1.0 mm",
    "standard": "ISO 4762 / DIN 912",
    "strength": "—",
    "propertyClass": "—",
    "fastenerType": "Socket Head Cap Screw",
    "remark": "—",
    "availableSizes": [
      "M6 × 20"
    ],
    "price": 13,
    "currency": "INR",
    "moq": 100,
    "stockStatus": "in-stock",
    "images": [
      "/products/catalog/shcs-m6x20.jpg"
    ],
    "modelPath": null,
    "specs": [
      {
        "label": "Fastener type",
        "value": "Socket Head Cap Screw"
      },
      {
        "label": "Standard",
        "value": "ISO 4762 / DIN 912"
      },
      {
        "label": "Thread diameter",
        "value": "M6 (6 mm)"
      },
      {
        "label": "Length",
        "value": "20 mm"
      },
      {
        "label": "Thread pitch",
        "value": "1.0 mm"
      },
      {
        "label": "Head diameter",
        "value": "10.0 mm"
      },
      {
        "label": "Head height",
        "value": "6.0 mm"
      },
      {
        "label": "Allen key size",
        "value": "5.0 mm"
      },
      {
        "label": "Drive type",
        "value": "Internal Hex"
      },
      {
        "label": "Material",
        "value": "Standard Material (STD)"
      },
      {
        "label": "Surface finish",
        "value": "Standard (as supplied)"
      },
      {
        "label": "Grade",
        "value": "A4-80"
      }
    ],
    "related": [
      "e46",
      "e47",
      "e48"
    ],
    "seoTitle": "M6 SHCS × 20 mm | WELTOQ",
    "seoDescription": "M6 SHCS × 20 mm · ISO 4762 / DIN 912. A Standard M6×20 SHCS (Socket Head Cap Screw) is a metric threaded fastener featuring a cylindrical head with an internal hexagonal (Allen) drive. It has a nomi…",
    "keywords": [
      "M6",
      "m6 shcs × 20 mm",
      "din-912",
      "fastener",
      "Socket Head Cap Screw",
      "ISO 4762 / DIN 912",
      "WELTOQ catalogue"
    ],
    "sample": false,
    "featured": false,
    "catalogPage": 21,
    "applications": [
      "Precision mechanical assemblies",
      "Electronics and electrical enclosures",
      "Robotics and automation equipment",
      "3D printers and prototyping machines",
      "Industrial machinery and fixtures"
    ]
  },
  {
    "id": "e50",
    "sku": "SHCS-M6X25",
    "name": "M6 SHCS × 25 mm",
    "slug": "m6-shcs-25",
    "category": "m6-fasteners",
    "shortDescription": "M6 SHCS × 25 mm · ISO 4762 / DIN 912",
    "fullDescription": "A Standard M6×25 SHCS (Socket Head Cap Screw) is a metric threaded fastener featuring a cylindrical head with an internal hexagonal (Allen) drive. It has a nominal thread diameter of 6 mm and a length of 25 mm, measured from the underside of the head to the tip. It provides reliable clamping force and secure fastening in mechanical assemblies, machinery, and industrial applications.",
    "material": "Standard Material (STD)",
    "grade": "A4-80",
    "finish": "Standard (as supplied)",
    "diameter": "M6",
    "length": "25 mm",
    "threadType": "Metric coarse",
    "threadPitch": "1.0 mm",
    "standard": "ISO 4762 / DIN 912",
    "strength": "—",
    "propertyClass": "—",
    "fastenerType": "Socket Head Cap Screw",
    "remark": "—",
    "availableSizes": [
      "M6 × 25"
    ],
    "price": 13.8,
    "currency": "INR",
    "moq": 100,
    "stockStatus": "in-stock",
    "images": [
      "/products/catalog/shcs-m6x25.jpg"
    ],
    "modelPath": null,
    "specs": [
      {
        "label": "Fastener type",
        "value": "Socket Head Cap Screw"
      },
      {
        "label": "Standard",
        "value": "ISO 4762 / DIN 912"
      },
      {
        "label": "Thread diameter",
        "value": "M6 (6 mm)"
      },
      {
        "label": "Length",
        "value": "25 mm"
      },
      {
        "label": "Thread pitch",
        "value": "1.0 mm"
      },
      {
        "label": "Head diameter",
        "value": "10.0 mm"
      },
      {
        "label": "Head height",
        "value": "6.0 mm"
      },
      {
        "label": "Allen key size",
        "value": "5.0 mm"
      },
      {
        "label": "Drive type",
        "value": "Internal Hex"
      },
      {
        "label": "Material",
        "value": "Standard Material (STD)"
      },
      {
        "label": "Surface finish",
        "value": "Standard (as supplied)"
      },
      {
        "label": "Grade",
        "value": "A4-80"
      }
    ],
    "related": [
      "e46",
      "e47",
      "e48"
    ],
    "seoTitle": "M6 SHCS × 25 mm | WELTOQ",
    "seoDescription": "M6 SHCS × 25 mm · ISO 4762 / DIN 912. A Standard M6×25 SHCS (Socket Head Cap Screw) is a metric threaded fastener featuring a cylindrical head with an internal hexagonal (Allen) drive. It has a nomi…",
    "keywords": [
      "M6",
      "m6 shcs × 25 mm",
      "din-912",
      "fastener",
      "Socket Head Cap Screw",
      "ISO 4762 / DIN 912",
      "WELTOQ catalogue"
    ],
    "sample": false,
    "featured": false,
    "catalogPage": 22,
    "applications": [
      "Precision mechanical assemblies",
      "Electronics and electrical enclosures",
      "Robotics and automation equipment",
      "3D printers and prototyping machines",
      "Industrial machinery and fixtures"
    ]
  },
  {
    "id": "e51",
    "sku": "SHCS-M6X30",
    "name": "M6 SHCS × 30 mm",
    "slug": "m6-shcs-30",
    "category": "m6-fasteners",
    "shortDescription": "M6 SHCS × 30 mm · ISO 4762 / DIN 912",
    "fullDescription": "A Standard M6×30 SHCS (Socket Head Cap Screw) is a metric threaded fastener featuring a cylindrical head with an internal hexagonal (Allen) drive. It has a nominal thread diameter of 6 mm and a length of 30 mm, measured from the underside of the head to the tip. It is designed to provide secure clamping force and reliable fastening in mechanical assemblies requiring longer thread engagement.",
    "material": "Standard Material (STD)",
    "grade": "A4-80",
    "finish": "Standard (as supplied)",
    "diameter": "M6",
    "length": "30 mm",
    "threadType": "Metric coarse",
    "threadPitch": "1.0 mm",
    "standard": "ISO 4762 / DIN 912",
    "strength": "—",
    "propertyClass": "—",
    "fastenerType": "Socket Head Cap Screw",
    "remark": "—",
    "availableSizes": [
      "M6 × 30"
    ],
    "price": 14.5,
    "currency": "INR",
    "moq": 100,
    "stockStatus": "in-stock",
    "images": [
      "/products/catalog/shcs-m6x30.jpg"
    ],
    "modelPath": null,
    "specs": [
      {
        "label": "Fastener type",
        "value": "Socket Head Cap Screw"
      },
      {
        "label": "Standard",
        "value": "ISO 4762 / DIN 912"
      },
      {
        "label": "Thread diameter",
        "value": "M6 (6 mm)"
      },
      {
        "label": "Length",
        "value": "30 mm"
      },
      {
        "label": "Thread pitch",
        "value": "1.0 mm"
      },
      {
        "label": "Head diameter",
        "value": "10.0 mm"
      },
      {
        "label": "Head height",
        "value": "6.0 mm"
      },
      {
        "label": "Allen key size",
        "value": "5.0 mm"
      },
      {
        "label": "Drive type",
        "value": "Internal Hex"
      },
      {
        "label": "Material",
        "value": "Standard Material (STD)"
      },
      {
        "label": "Surface finish",
        "value": "Standard (as supplied)"
      },
      {
        "label": "Grade",
        "value": "A4-80"
      }
    ],
    "related": [
      "e46",
      "e47",
      "e48"
    ],
    "seoTitle": "M6 SHCS × 30 mm | WELTOQ",
    "seoDescription": "M6 SHCS × 30 mm · ISO 4762 / DIN 912. A Standard M6×30 SHCS (Socket Head Cap Screw) is a metric threaded fastener featuring a cylindrical head with an internal hexagonal (Allen) drive. It has a nomi…",
    "keywords": [
      "M6",
      "m6 shcs × 30 mm",
      "din-912",
      "fastener",
      "Socket Head Cap Screw",
      "ISO 4762 / DIN 912",
      "WELTOQ catalogue"
    ],
    "sample": false,
    "featured": false,
    "catalogPage": 23,
    "applications": [
      "Precision mechanical assemblies",
      "Electronics and electrical enclosures",
      "Robotics and automation equipment",
      "3D printers and prototyping machines",
      "Industrial machinery and fixtures"
    ]
  },
  {
    "id": "e52",
    "sku": "SHCS-M6X35",
    "name": "M6 SHCS × 35 mm",
    "slug": "m6-shcs-35",
    "category": "m6-fasteners",
    "shortDescription": "M6 SHCS × 35 mm · ISO 4762 / DIN 912",
    "fullDescription": "A Standard M6×35 SHCS (Socket Head Cap Screw) is a metric threaded fastener featuring a cylindrical head with an internal hexagonal (Allen) drive. It has a nominal thread diameter of 6 mm and a length of 35 mm, measured from the underside of the head to the tip. It provides reliable clamping force and secure fastening in mechanical assemblies requiring longer thread engagement.",
    "material": "Standard Material (STD)",
    "grade": "A4-80",
    "finish": "Standard (as supplied)",
    "diameter": "M6",
    "length": "35 mm",
    "threadType": "Metric coarse",
    "threadPitch": "1.0 mm",
    "standard": "ISO 4762 / DIN 912",
    "strength": "—",
    "propertyClass": "—",
    "fastenerType": "Socket Head Cap Screw",
    "remark": "—",
    "availableSizes": [
      "M6 × 35"
    ],
    "price": 15.2,
    "currency": "INR",
    "moq": 100,
    "stockStatus": "low-stock",
    "images": [
      "/products/catalog/shcs-m6x35.jpg"
    ],
    "modelPath": null,
    "specs": [
      {
        "label": "Fastener type",
        "value": "Socket Head Cap Screw"
      },
      {
        "label": "Standard",
        "value": "ISO 4762 / DIN 912"
      },
      {
        "label": "Thread diameter",
        "value": "M6 (6 mm)"
      },
      {
        "label": "Length",
        "value": "35 mm"
      },
      {
        "label": "Thread pitch",
        "value": "1.0 mm"
      },
      {
        "label": "Head diameter",
        "value": "10.0 mm"
      },
      {
        "label": "Head height",
        "value": "6.0 mm"
      },
      {
        "label": "Allen key size",
        "value": "5.0 mm"
      },
      {
        "label": "Drive type",
        "value": "Internal Hex"
      },
      {
        "label": "Material",
        "value": "Standard Material (STD)"
      },
      {
        "label": "Surface finish",
        "value": "Standard (as supplied)"
      },
      {
        "label": "Grade",
        "value": "A4-80"
      }
    ],
    "related": [
      "e46",
      "e47",
      "e48"
    ],
    "seoTitle": "M6 SHCS × 35 mm | WELTOQ",
    "seoDescription": "M6 SHCS × 35 mm · ISO 4762 / DIN 912. A Standard M6×35 SHCS (Socket Head Cap Screw) is a metric threaded fastener featuring a cylindrical head with an internal hexagonal (Allen) drive. It has a nomi…",
    "keywords": [
      "M6",
      "m6 shcs × 35 mm",
      "din-912",
      "fastener",
      "Socket Head Cap Screw",
      "ISO 4762 / DIN 912",
      "WELTOQ catalogue"
    ],
    "sample": false,
    "featured": false,
    "catalogPage": 24,
    "applications": [
      "Precision mechanical assemblies",
      "Electronics and electrical enclosures",
      "Robotics and automation equipment",
      "3D printers and prototyping machines",
      "Industrial machinery and fixtures"
    ]
  },
  {
    "id": "e53",
    "sku": "NUT-M6-RH",
    "name": "RH THREAD NUTS M6",
    "slug": "rh-thread-nuts-m6",
    "category": "m6-fasteners",
    "shortDescription": "RH THREAD NUTS M6 · ISO 4032 / DIN 934",
    "fullDescription": "A Standard M6 Hex Nut is a metric, six-sided threaded fastener designed to mate with an M6 screw or bolt. It features an internal metric thread and six external flat sides for tightening with a suitable wrench or spanner. It provides a reliable fastening solution for securing components in mechanical assemblies, machinery, structural equipment, robotics, and industrial applications.",
    "material": "Standard Material (STD)",
    "grade": "A4",
    "finish": "Standard (as supplied)",
    "diameter": "M6",
    "length": "—",
    "threadType": "Metric coarse",
    "threadPitch": "1.0 mm",
    "standard": "ISO 4032 / DIN 934",
    "strength": "—",
    "propertyClass": "—",
    "fastenerType": "Standard Hex Nut",
    "remark": "—",
    "availableSizes": [
      "M6"
    ],
    "price": 3.5,
    "currency": "INR",
    "moq": 100,
    "stockStatus": "in-stock",
    "images": [
      "/products/catalog/hex-nut-m6.jpg"
    ],
    "modelPath": null,
    "specs": [
      {
        "label": "Fastener type",
        "value": "Standard Hex Nut"
      },
      {
        "label": "Standard",
        "value": "ISO 4032 / DIN 934"
      },
      {
        "label": "Thread size",
        "value": "M6 (6 mm)"
      },
      {
        "label": "Thread pitch",
        "value": "1.0 mm"
      },
      {
        "label": "Across flats",
        "value": "10.0 mm"
      },
      {
        "label": "Nut thickness",
        "value": "5.0 mm"
      },
      {
        "label": "Nut type",
        "value": "Hex Nut (Full Nut)"
      },
      {
        "label": "Material",
        "value": "Standard Material (STD)"
      },
      {
        "label": "Surface finish",
        "value": "Standard (as supplied)"
      },
      {
        "label": "Grade",
        "value": "A4"
      }
    ],
    "related": [
      "e46",
      "e47",
      "e48"
    ],
    "seoTitle": "RH THREAD NUTS M6 | WELTOQ",
    "seoDescription": "RH THREAD NUTS M6 · ISO 4032 / DIN 934. A Standard M6 Hex Nut is a metric, six-sided threaded fastener designed to mate with an M6 screw or bolt. It features an internal metric thread and six external…",
    "keywords": [
      "M6",
      "rh thread nuts m6",
      "din-934",
      "fastener",
      "Standard Hex Nut",
      "ISO 4032 / DIN 934",
      "WELTOQ catalogue"
    ],
    "sample": false,
    "featured": false,
    "catalogPage": 40,
    "applications": [
      "Securing M6 screws and bolts",
      "General mechanical and structural assemblies",
      "Machinery and equipment enclosures",
      "Robotics, automation, and motion systems",
      "Industrial and prototype equipment"
    ]
  },
  {
    "id": "e65",
    "sku": "SHCS-M8X10",
    "name": "M8 SHCS × 10 mm",
    "slug": "m8-shcs-10",
    "category": "m8-fasteners",
    "shortDescription": "M8 SHCS × 10 mm · ISO 4762 / DIN 912",
    "fullDescription": "A Standard M8×10 SHCS (Socket Head Cap Screw) is a metric threaded fastener featuring a cylindrical head with an internal hexagonal (Allen) drive. It has a nominal thread diameter of 8 mm and a length of 10 mm, measured from the underside of the head to the tip. It provides reliable clamping force and secure fastening in mechanical assemblies, machinery, and industrial applications.",
    "material": "Standard Material (STD)",
    "grade": "A4-80",
    "finish": "Standard (as supplied)",
    "diameter": "M8",
    "length": "10 mm",
    "threadType": "Metric coarse",
    "threadPitch": "1.25 mm",
    "standard": "ISO 4762 / DIN 912",
    "strength": "—",
    "propertyClass": "—",
    "fastenerType": "Socket Head Cap Screw",
    "remark": "—",
    "availableSizes": [
      "M8 × 10"
    ],
    "price": 18.5,
    "currency": "INR",
    "moq": 100,
    "stockStatus": "low-stock",
    "images": [
      "/products/catalog/shcs-m8x10.jpg"
    ],
    "modelPath": null,
    "specs": [
      {
        "label": "Fastener type",
        "value": "Socket Head Cap Screw"
      },
      {
        "label": "Standard",
        "value": "ISO 4762 / DIN 912"
      },
      {
        "label": "Thread diameter",
        "value": "M8 (8 mm)"
      },
      {
        "label": "Length",
        "value": "10 mm"
      },
      {
        "label": "Thread pitch",
        "value": "1.25 mm"
      },
      {
        "label": "Head diameter",
        "value": "13.0 mm"
      },
      {
        "label": "Head height",
        "value": "8.0 mm"
      },
      {
        "label": "Allen key size",
        "value": "6.0 mm"
      },
      {
        "label": "Drive type",
        "value": "Internal Hex"
      },
      {
        "label": "Material",
        "value": "Standard Material (STD)"
      },
      {
        "label": "Surface finish",
        "value": "Standard (as supplied)"
      },
      {
        "label": "Grade",
        "value": "A4-80"
      }
    ],
    "related": [
      "e66",
      "e67",
      "e68"
    ],
    "seoTitle": "M8 SHCS × 10 mm | WELTOQ",
    "seoDescription": "M8 SHCS × 10 mm · ISO 4762 / DIN 912. A Standard M8×10 SHCS (Socket Head Cap Screw) is a metric threaded fastener featuring a cylindrical head with an internal hexagonal (Allen) drive. It has a nomi…",
    "keywords": [
      "M8",
      "m8 shcs × 10 mm",
      "din-912",
      "fastener",
      "Socket Head Cap Screw",
      "ISO 4762 / DIN 912",
      "WELTOQ catalogue"
    ],
    "sample": false,
    "featured": false,
    "catalogPage": 26,
    "applications": [
      "Precision mechanical assemblies",
      "Electronics and electrical enclosures",
      "Robotics and automation equipment",
      "3D printers and prototyping machines",
      "Industrial machinery and fixtures"
    ]
  },
  {
    "id": "e66",
    "sku": "SHCS-M8X12",
    "name": "M8 SHCS × 12 mm",
    "slug": "m8-shcs-12",
    "category": "m8-fasteners",
    "shortDescription": "M8 SHCS × 12 mm · ISO 4762 / DIN 912",
    "fullDescription": "A Standard M8×12 SHCS (Socket Head Cap Screw) is a metric threaded fastener featuring a cylindrical head with an internal hexagonal (Allen) drive. It has a nominal thread diameter of 8 mm and a length of 12 mm, measured from the underside of the head to the tip. It provides reliable clamping force and secure fastening in mechanical assemblies, machinery, and industrial applications.",
    "material": "Standard Material (STD)",
    "grade": "A4-80",
    "finish": "Standard (as supplied)",
    "diameter": "M8",
    "length": "12 mm",
    "threadType": "Metric coarse",
    "threadPitch": "1.25 mm",
    "standard": "ISO 4762 / DIN 912",
    "strength": "—",
    "propertyClass": "—",
    "fastenerType": "Socket Head Cap Screw",
    "remark": "—",
    "availableSizes": [
      "M8 × 12"
    ],
    "price": 18.8,
    "currency": "INR",
    "moq": 100,
    "stockStatus": "in-stock",
    "images": [
      "/products/catalog/shcs-m8x12.jpg"
    ],
    "modelPath": null,
    "specs": [
      {
        "label": "Fastener type",
        "value": "Socket Head Cap Screw"
      },
      {
        "label": "Standard",
        "value": "ISO 4762 / DIN 912"
      },
      {
        "label": "Thread diameter",
        "value": "M8 (8 mm)"
      },
      {
        "label": "Length",
        "value": "12 mm"
      },
      {
        "label": "Thread pitch",
        "value": "1.25 mm"
      },
      {
        "label": "Head diameter",
        "value": "13.0 mm"
      },
      {
        "label": "Head height",
        "value": "8.0 mm"
      },
      {
        "label": "Allen key size",
        "value": "6.0 mm"
      },
      {
        "label": "Drive type",
        "value": "Internal Hex"
      },
      {
        "label": "Material",
        "value": "Standard Material (STD)"
      },
      {
        "label": "Surface finish",
        "value": "Standard (as supplied)"
      },
      {
        "label": "Grade",
        "value": "A4-80"
      }
    ],
    "related": [
      "e65",
      "e67",
      "e68"
    ],
    "seoTitle": "M8 SHCS × 12 mm | WELTOQ",
    "seoDescription": "M8 SHCS × 12 mm · ISO 4762 / DIN 912. A Standard M8×12 SHCS (Socket Head Cap Screw) is a metric threaded fastener featuring a cylindrical head with an internal hexagonal (Allen) drive. It has a nomi…",
    "keywords": [
      "M8",
      "m8 shcs × 12 mm",
      "din-912",
      "fastener",
      "Socket Head Cap Screw",
      "ISO 4762 / DIN 912",
      "WELTOQ catalogue"
    ],
    "sample": false,
    "featured": false,
    "catalogPage": 25,
    "applications": [
      "Precision mechanical assemblies",
      "Electronics and electrical enclosures",
      "Robotics and automation equipment",
      "3D printers and prototyping machines",
      "Industrial machinery and fixtures"
    ]
  },
  {
    "id": "e67",
    "sku": "SHCS-M8X16",
    "name": "M8 SHCS × 16 mm",
    "slug": "m8-shcs-16",
    "category": "m8-fasteners",
    "shortDescription": "M8 SHCS × 16 mm · ISO 4762 / DIN 912",
    "fullDescription": "A Standard M8×16 SHCS (Socket Head Cap Screw) is a metric threaded fastener featuring a cylindrical head with an internal hexagonal (Allen) drive. It has a nominal thread diameter of 8 mm and a length of 16 mm, measured from the underside of the head to the tip. It provides reliable clamping force and secure fastening in mechanical assemblies, machinery, and industrial applications.",
    "material": "Standard Material (STD)",
    "grade": "A4-80",
    "finish": "Standard (as supplied)",
    "diameter": "M8",
    "length": "16 mm",
    "threadType": "Metric coarse",
    "threadPitch": "1.25 mm",
    "standard": "ISO 4762 / DIN 912",
    "strength": "—",
    "propertyClass": "—",
    "fastenerType": "Socket Head Cap Screw",
    "remark": "—",
    "availableSizes": [
      "M8 × 16"
    ],
    "price": 19.4,
    "currency": "INR",
    "moq": 100,
    "stockStatus": "in-stock",
    "images": [
      "/products/catalog/shcs-m8x16.jpg"
    ],
    "modelPath": null,
    "specs": [
      {
        "label": "Fastener type",
        "value": "Socket Head Cap Screw"
      },
      {
        "label": "Standard",
        "value": "ISO 4762 / DIN 912"
      },
      {
        "label": "Thread diameter",
        "value": "M8 (8 mm)"
      },
      {
        "label": "Length",
        "value": "16 mm"
      },
      {
        "label": "Thread pitch",
        "value": "1.25 mm"
      },
      {
        "label": "Head diameter",
        "value": "13.0 mm"
      },
      {
        "label": "Head height",
        "value": "8.0 mm"
      },
      {
        "label": "Allen key size",
        "value": "6.0 mm"
      },
      {
        "label": "Drive type",
        "value": "Internal Hex"
      },
      {
        "label": "Material",
        "value": "Standard Material (STD)"
      },
      {
        "label": "Surface finish",
        "value": "Standard (as supplied)"
      },
      {
        "label": "Grade",
        "value": "A4-80"
      }
    ],
    "related": [
      "e65",
      "e66",
      "e68"
    ],
    "seoTitle": "M8 SHCS × 16 mm | WELTOQ",
    "seoDescription": "M8 SHCS × 16 mm · ISO 4762 / DIN 912. A Standard M8×16 SHCS (Socket Head Cap Screw) is a metric threaded fastener featuring a cylindrical head with an internal hexagonal (Allen) drive. It has a nomi…",
    "keywords": [
      "M8",
      "m8 shcs × 16 mm",
      "din-912",
      "fastener",
      "Socket Head Cap Screw",
      "ISO 4762 / DIN 912",
      "WELTOQ catalogue"
    ],
    "sample": false,
    "featured": true,
    "catalogPage": 27,
    "applications": [
      "Precision mechanical assemblies",
      "Electronics and electrical enclosures",
      "Robotics and automation equipment",
      "3D printers and prototyping machines",
      "Industrial machinery and fixtures"
    ]
  },
  {
    "id": "e68",
    "sku": "SHCS-M8X20",
    "name": "M8 SHCS × 20 mm",
    "slug": "m8-shcs-20",
    "category": "m8-fasteners",
    "shortDescription": "M8 SHCS × 20 mm · ISO 4762 / DIN 912",
    "fullDescription": "A Standard M8×20 SHCS (Socket Head Cap Screw) is a metric threaded fastener featuring a cylindrical head with an internal hexagonal (Allen) drive. It has a nominal thread diameter of 8 mm and a length of 20 mm, measured from the underside of the head to the tip. It provides reliable clamping force and secure fastening in mechanical assemblies, machinery, and industrial applications.",
    "material": "Standard Material (STD)",
    "grade": "A4-80",
    "finish": "Standard (as supplied)",
    "diameter": "M8",
    "length": "20 mm",
    "threadType": "Metric coarse",
    "threadPitch": "1.25 mm",
    "standard": "ISO 4762 / DIN 912",
    "strength": "—",
    "propertyClass": "—",
    "fastenerType": "Socket Head Cap Screw",
    "remark": "—",
    "availableSizes": [
      "M8 × 20"
    ],
    "price": 20,
    "currency": "INR",
    "moq": 100,
    "stockStatus": "in-stock",
    "images": [
      "/products/catalog/shcs-m8x20.jpg"
    ],
    "modelPath": null,
    "specs": [
      {
        "label": "Fastener type",
        "value": "Socket Head Cap Screw"
      },
      {
        "label": "Standard",
        "value": "ISO 4762 / DIN 912"
      },
      {
        "label": "Thread diameter",
        "value": "M8 (8 mm)"
      },
      {
        "label": "Length",
        "value": "20 mm"
      },
      {
        "label": "Thread pitch",
        "value": "1.25 mm"
      },
      {
        "label": "Head diameter",
        "value": "13.0 mm"
      },
      {
        "label": "Head height",
        "value": "8.0 mm"
      },
      {
        "label": "Allen key size",
        "value": "6.0 mm"
      },
      {
        "label": "Drive type",
        "value": "Internal Hex"
      },
      {
        "label": "Material",
        "value": "Standard Material (STD)"
      },
      {
        "label": "Surface finish",
        "value": "Standard (as supplied)"
      },
      {
        "label": "Grade",
        "value": "A4-80"
      }
    ],
    "related": [
      "e65",
      "e66",
      "e67"
    ],
    "seoTitle": "M8 SHCS × 20 mm | WELTOQ",
    "seoDescription": "M8 SHCS × 20 mm · ISO 4762 / DIN 912. A Standard M8×20 SHCS (Socket Head Cap Screw) is a metric threaded fastener featuring a cylindrical head with an internal hexagonal (Allen) drive. It has a nomi…",
    "keywords": [
      "M8",
      "m8 shcs × 20 mm",
      "din-912",
      "fastener",
      "Socket Head Cap Screw",
      "ISO 4762 / DIN 912",
      "WELTOQ catalogue"
    ],
    "sample": false,
    "featured": false,
    "catalogPage": 28,
    "applications": [
      "Precision mechanical assemblies",
      "Electronics and electrical enclosures",
      "Robotics and automation equipment",
      "3D printers and prototyping machines",
      "Industrial machinery and fixtures"
    ]
  },
  {
    "id": "e69",
    "sku": "SHCS-M8X25",
    "name": "M8 SHCS × 25 mm",
    "slug": "m8-shcs-25",
    "category": "m8-fasteners",
    "shortDescription": "M8 SHCS × 25 mm · ISO 4762 / DIN 912",
    "fullDescription": "A Standard M8×25 SHCS (Socket Head Cap Screw) is a metric threaded fastener featuring a cylindrical head with an internal hexagonal (Allen) drive. It has a nominal thread diameter of 8 mm and a length of 25 mm, measured from the underside of the head to the tip. It provides reliable clamping force and secure fastening in mechanical assemblies, machinery, and industrial applications.",
    "material": "Standard Material (STD)",
    "grade": "A4-80",
    "finish": "Standard (as supplied)",
    "diameter": "M8",
    "length": "25 mm",
    "threadType": "Metric coarse",
    "threadPitch": "1.25 mm",
    "standard": "ISO 4762 / DIN 912",
    "strength": "—",
    "propertyClass": "—",
    "fastenerType": "Socket Head Cap Screw",
    "remark": "—",
    "availableSizes": [
      "M8 × 25"
    ],
    "price": 20.8,
    "currency": "INR",
    "moq": 100,
    "stockStatus": "in-stock",
    "images": [
      "/products/catalog/shcs-m8x25.jpg"
    ],
    "modelPath": null,
    "specs": [
      {
        "label": "Fastener type",
        "value": "Socket Head Cap Screw"
      },
      {
        "label": "Standard",
        "value": "ISO 4762 / DIN 912"
      },
      {
        "label": "Thread diameter",
        "value": "M8 (8 mm)"
      },
      {
        "label": "Length",
        "value": "25 mm"
      },
      {
        "label": "Thread pitch",
        "value": "1.25 mm"
      },
      {
        "label": "Head diameter",
        "value": "13.0 mm"
      },
      {
        "label": "Head height",
        "value": "8.0 mm"
      },
      {
        "label": "Allen key size",
        "value": "6.0 mm"
      },
      {
        "label": "Drive type",
        "value": "Internal Hex"
      },
      {
        "label": "Material",
        "value": "Standard Material (STD)"
      },
      {
        "label": "Surface finish",
        "value": "Standard (as supplied)"
      },
      {
        "label": "Grade",
        "value": "A4-80"
      }
    ],
    "related": [
      "e65",
      "e66",
      "e67"
    ],
    "seoTitle": "M8 SHCS × 25 mm | WELTOQ",
    "seoDescription": "M8 SHCS × 25 mm · ISO 4762 / DIN 912. A Standard M8×25 SHCS (Socket Head Cap Screw) is a metric threaded fastener featuring a cylindrical head with an internal hexagonal (Allen) drive. It has a nomi…",
    "keywords": [
      "M8",
      "m8 shcs × 25 mm",
      "din-912",
      "fastener",
      "Socket Head Cap Screw",
      "ISO 4762 / DIN 912",
      "WELTOQ catalogue"
    ],
    "sample": false,
    "featured": false,
    "catalogPage": 29,
    "applications": [
      "Precision mechanical assemblies",
      "Electronics and electrical enclosures",
      "Robotics and automation equipment",
      "3D printers and prototyping machines",
      "Industrial machinery and fixtures"
    ]
  },
  {
    "id": "e70",
    "sku": "SHCS-M8X30",
    "name": "M8 SHCS × 30 mm",
    "slug": "m8-shcs-30",
    "category": "m8-fasteners",
    "shortDescription": "M8 SHCS × 30 mm · ISO 4762 / DIN 912",
    "fullDescription": "A Standard M8×30 SHCS (Socket Head Cap Screw) is a metric threaded fastener featuring a cylindrical head with an internal hexagonal (Allen) drive. It has a nominal thread diameter of 8 mm and a length of 30 mm, measured from the underside of the head to the tip. It provides reliable clamping force and secure fastening in mechanical assemblies requiring longer thread engagement.",
    "material": "Standard Material (STD)",
    "grade": "A4-80",
    "finish": "Standard (as supplied)",
    "diameter": "M8",
    "length": "30 mm",
    "threadType": "Metric coarse",
    "threadPitch": "1.25 mm",
    "standard": "ISO 4762 / DIN 912",
    "strength": "—",
    "propertyClass": "—",
    "fastenerType": "Socket Head Cap Screw",
    "remark": "—",
    "availableSizes": [
      "M8 × 30"
    ],
    "price": 21.5,
    "currency": "INR",
    "moq": 100,
    "stockStatus": "in-stock",
    "images": [
      "/products/catalog/shcs-m8x30.jpg"
    ],
    "modelPath": null,
    "specs": [
      {
        "label": "Fastener type",
        "value": "Socket Head Cap Screw"
      },
      {
        "label": "Standard",
        "value": "ISO 4762 / DIN 912"
      },
      {
        "label": "Thread diameter",
        "value": "M8 (8 mm)"
      },
      {
        "label": "Length",
        "value": "30 mm"
      },
      {
        "label": "Thread pitch",
        "value": "1.25 mm"
      },
      {
        "label": "Head diameter",
        "value": "13.0 mm"
      },
      {
        "label": "Head height",
        "value": "8.0 mm"
      },
      {
        "label": "Allen key size",
        "value": "6.0 mm"
      },
      {
        "label": "Drive type",
        "value": "Internal Hex"
      },
      {
        "label": "Material",
        "value": "Standard Material (STD)"
      },
      {
        "label": "Surface finish",
        "value": "Standard (as supplied)"
      },
      {
        "label": "Grade",
        "value": "A4-80"
      }
    ],
    "related": [
      "e65",
      "e66",
      "e67"
    ],
    "seoTitle": "M8 SHCS × 30 mm | WELTOQ",
    "seoDescription": "M8 SHCS × 30 mm · ISO 4762 / DIN 912. A Standard M8×30 SHCS (Socket Head Cap Screw) is a metric threaded fastener featuring a cylindrical head with an internal hexagonal (Allen) drive. It has a nomi…",
    "keywords": [
      "M8",
      "m8 shcs × 30 mm",
      "din-912",
      "fastener",
      "Socket Head Cap Screw",
      "ISO 4762 / DIN 912",
      "WELTOQ catalogue"
    ],
    "sample": false,
    "featured": false,
    "catalogPage": 30,
    "applications": [
      "Precision mechanical assemblies",
      "Electronics and electrical enclosures",
      "Robotics and automation equipment",
      "3D printers and prototyping machines",
      "Industrial machinery and fixtures"
    ]
  },
  {
    "id": "e71",
    "sku": "SHCS-M8X35",
    "name": "M8 SHCS × 35 mm",
    "slug": "m8-shcs-35",
    "category": "m8-fasteners",
    "shortDescription": "M8 SHCS × 35 mm · ISO 4762 / DIN 912",
    "fullDescription": "A Standard M8×35 SHCS (Socket Head Cap Screw) is a metric threaded fastener featuring a cylindrical head with an internal hexagonal (Allen) drive. It has a nominal thread diameter of 8 mm and a length of 35 mm, measured from the underside of the head to the tip. It provides reliable clamping force and secure fastening in mechanical assemblies requiring longer thread engagement.",
    "material": "Standard Material (STD)",
    "grade": "A4-80",
    "finish": "Standard (as supplied)",
    "diameter": "M8",
    "length": "35 mm",
    "threadType": "Metric coarse",
    "threadPitch": "1.25 mm",
    "standard": "ISO 4762 / DIN 912",
    "strength": "—",
    "propertyClass": "—",
    "fastenerType": "Socket Head Cap Screw",
    "remark": "—",
    "availableSizes": [
      "M8 × 35"
    ],
    "price": 22.2,
    "currency": "INR",
    "moq": 100,
    "stockStatus": "in-stock",
    "images": [
      "/products/catalog/shcs-m8x35.jpg"
    ],
    "modelPath": null,
    "specs": [
      {
        "label": "Fastener type",
        "value": "Socket Head Cap Screw"
      },
      {
        "label": "Standard",
        "value": "ISO 4762 / DIN 912"
      },
      {
        "label": "Thread diameter",
        "value": "M8 (8 mm)"
      },
      {
        "label": "Length",
        "value": "35 mm"
      },
      {
        "label": "Thread pitch",
        "value": "1.25 mm"
      },
      {
        "label": "Head diameter",
        "value": "13.0 mm"
      },
      {
        "label": "Head height",
        "value": "8.0 mm"
      },
      {
        "label": "Allen key size",
        "value": "6.0 mm"
      },
      {
        "label": "Drive type",
        "value": "Internal Hex"
      },
      {
        "label": "Material",
        "value": "Standard Material (STD)"
      },
      {
        "label": "Surface finish",
        "value": "Standard (as supplied)"
      },
      {
        "label": "Grade",
        "value": "A4-80"
      }
    ],
    "related": [
      "e65",
      "e66",
      "e67"
    ],
    "seoTitle": "M8 SHCS × 35 mm | WELTOQ",
    "seoDescription": "M8 SHCS × 35 mm · ISO 4762 / DIN 912. A Standard M8×35 SHCS (Socket Head Cap Screw) is a metric threaded fastener featuring a cylindrical head with an internal hexagonal (Allen) drive. It has a nomi…",
    "keywords": [
      "M8",
      "m8 shcs × 35 mm",
      "din-912",
      "fastener",
      "Socket Head Cap Screw",
      "ISO 4762 / DIN 912",
      "WELTOQ catalogue"
    ],
    "sample": false,
    "featured": false,
    "catalogPage": 31,
    "applications": [
      "Precision mechanical assemblies",
      "Electronics and electrical enclosures",
      "Robotics and automation equipment",
      "3D printers and prototyping machines",
      "Industrial machinery and fixtures"
    ]
  },
  {
    "id": "e72",
    "sku": "NUT-M8-RH",
    "name": "RH THREAD NUTS M8",
    "slug": "rh-thread-nuts-m8",
    "category": "m8-fasteners",
    "shortDescription": "RH THREAD NUTS M8 · ISO 4032 / DIN 934",
    "fullDescription": "A Standard M8 Hex Nut is a metric, six-sided threaded fastener designed to mate with an M8 screw or bolt. It features an internal metric thread and six external flat sides for tightening with a suitable wrench or spanner. It provides a reliable fastening solution for securing components in mechanical assemblies, machinery, structural equipment, robotics, automotive, and industrial applications.",
    "material": "Standard Material (STD)",
    "grade": "A4",
    "finish": "Standard (as supplied)",
    "diameter": "M8",
    "length": "—",
    "threadType": "Metric coarse",
    "threadPitch": "1.25 mm",
    "standard": "ISO 4032 / DIN 934",
    "strength": "—",
    "propertyClass": "—",
    "fastenerType": "Standard Hex Nut",
    "remark": "—",
    "availableSizes": [
      "M8"
    ],
    "price": 5,
    "currency": "INR",
    "moq": 100,
    "stockStatus": "in-stock",
    "images": [
      "/products/catalog/hex-nut-m8.jpg"
    ],
    "modelPath": null,
    "specs": [
      {
        "label": "Fastener type",
        "value": "Standard Hex Nut"
      },
      {
        "label": "Standard",
        "value": "ISO 4032 / DIN 934"
      },
      {
        "label": "Thread size",
        "value": "M8 (8 mm)"
      },
      {
        "label": "Thread pitch",
        "value": "1.25 mm"
      },
      {
        "label": "Across flats",
        "value": "13.0 mm"
      },
      {
        "label": "Nut thickness",
        "value": "6.5 mm"
      },
      {
        "label": "Nut type",
        "value": "Hex Nut (Full Nut)"
      },
      {
        "label": "Material",
        "value": "Standard Material (STD)"
      },
      {
        "label": "Surface finish",
        "value": "Standard (as supplied)"
      },
      {
        "label": "Grade",
        "value": "A4"
      }
    ],
    "related": [
      "e65",
      "e66",
      "e67"
    ],
    "seoTitle": "RH THREAD NUTS M8 | WELTOQ",
    "seoDescription": "RH THREAD NUTS M8 · ISO 4032 / DIN 934. A Standard M8 Hex Nut is a metric, six-sided threaded fastener designed to mate with an M8 screw or bolt. It features an internal metric thread and six external…",
    "keywords": [
      "M8",
      "rh thread nuts m8",
      "din-934",
      "fastener",
      "Standard Hex Nut",
      "ISO 4032 / DIN 934",
      "WELTOQ catalogue"
    ],
    "sample": false,
    "featured": false,
    "catalogPage": 41,
    "applications": [
      "Securing M8 screws and bolts",
      "General mechanical and structural assemblies",
      "Machinery and equipment enclosures",
      "Robotics, automation, and motion systems",
      "Industrial, automotive, and prototype equipment"
    ]
  },
  {
    "id": "e79",
    "sku": "ULTRA-M4-10",
    "name": "ULTRA LOW HEAD (HEX) M4 × 10 mm",
    "slug": "ultra-low-head-hex-m4-10",
    "category": "ultralow-sockets",
    "shortDescription": "ULTRA LOW HEAD (HEX) M4 × 10 mm · Ultraflat Head Socket Screw",
    "fullDescription": "A Standard M4×10 Ultraflat Head Fastener is a metric threaded screw featuring an extra-low-profile head and an internal hexagonal (Allen) drive. It has a nominal thread diameter of 4 mm and a length of 10 mm, measured from the underside of the head to the tip. Its low-profile design makes it suitable for compact mechanical assemblies where limited installation height and minimal head projection are important.",
    "material": "Standard Material (STD)",
    "grade": "Standard",
    "finish": "Standard (as supplied)",
    "diameter": "M4",
    "length": "10 mm",
    "threadType": "Metric coarse",
    "threadPitch": "0.7 mm",
    "standard": "—",
    "strength": "—",
    "propertyClass": "—",
    "fastenerType": "Ultraflat Head Socket Screw",
    "remark": "—",
    "availableSizes": [
      "M4 × 10"
    ],
    "price": 22.8,
    "currency": "INR",
    "moq": 100,
    "stockStatus": "in-stock",
    "images": [
      "/products/catalog/ultraflat-m4x10.jpg"
    ],
    "modelPath": null,
    "specs": [
      {
        "label": "Fastener type",
        "value": "Ultraflat Head Socket Screw"
      },
      {
        "label": "Thread diameter",
        "value": "M4 (4 mm)"
      },
      {
        "label": "Length",
        "value": "10 mm"
      },
      {
        "label": "Thread pitch",
        "value": "0.7 mm"
      },
      {
        "label": "Drive type",
        "value": "Internal Hex"
      },
      {
        "label": "Allen key size",
        "value": "2.5 mm"
      },
      {
        "label": "Head diameter",
        "value": "Depends on head design"
      },
      {
        "label": "Head height",
        "value": "Depends on head design"
      },
      {
        "label": "Material",
        "value": "Standard Material (STD)"
      },
      {
        "label": "Surface finish",
        "value": "Standard (as supplied)"
      },
      {
        "label": "Grade",
        "value": "Standard"
      }
    ],
    "related": [
      "e80",
      "e81",
      "e82"
    ],
    "seoTitle": "ULTRA LOW HEAD (HEX) M4 × 10 mm | WELTOQ",
    "seoDescription": "ULTRA LOW HEAD (HEX) M4 × 10 mm · Ultraflat Head Socket Screw. A Standard M4×10 Ultraflat Head Fastener is a metric threaded screw featuring an extra-low-profile head and an internal hexagonal (Allen) drive. It has a nomina…",
    "keywords": [
      "M4",
      "ultra low head (hex) m4 × 10 mm",
      "fastener",
      "Ultraflat Head Socket Screw",
      "WELTOQ catalogue"
    ],
    "sample": false,
    "featured": true,
    "catalogPage": 32,
    "applications": [
      "Low-profile mechanical assemblies",
      "Precision mechanical equipment",
      "Electronics and compact enclosures",
      "Robotics and automation systems",
      "3D printers and lightweight structures"
    ]
  },
  {
    "id": "e80",
    "sku": "ULTRA-M4-12",
    "name": "ULTRA LOW HEAD (HEX) M4 × 12 mm",
    "slug": "ultra-low-head-hex-m4-12",
    "category": "ultralow-sockets",
    "shortDescription": "ULTRA LOW HEAD (HEX) M4 × 12 mm · Ultraflat Head Socket Screw",
    "fullDescription": "A Standard M4×12 Ultraflat Head Fastener is a metric threaded screw featuring an extra-low-profile, wide cylindrical head with an internal hexagonal (Allen) drive. It has a nominal thread diameter of 4 mm and a length of 12 mm, measured from the underside of the head to the tip. Its low-profile design makes it suitable for compact mechanical assemblies where reduced head projection and limited installation space are important.",
    "material": "Standard Material (STD)",
    "grade": "Standard",
    "finish": "Standard (as supplied)",
    "diameter": "M4",
    "length": "12 mm",
    "threadType": "Metric coarse",
    "threadPitch": "0.7 mm",
    "standard": "—",
    "strength": "—",
    "propertyClass": "—",
    "fastenerType": "Ultraflat Head Socket Screw",
    "remark": "—",
    "availableSizes": [
      "M4 × 12"
    ],
    "price": 24,
    "currency": "INR",
    "moq": 100,
    "stockStatus": "in-stock",
    "images": [
      "/products/catalog/ultraflat-m4x12.jpg"
    ],
    "modelPath": null,
    "specs": [
      {
        "label": "Fastener type",
        "value": "Ultraflat Head Socket Screw"
      },
      {
        "label": "Thread diameter",
        "value": "M4 (4 mm)"
      },
      {
        "label": "Length",
        "value": "12 mm"
      },
      {
        "label": "Thread pitch",
        "value": "0.7 mm"
      },
      {
        "label": "Drive type",
        "value": "Internal Hex"
      },
      {
        "label": "Allen key size",
        "value": "2.5 mm"
      },
      {
        "label": "Head diameter",
        "value": "8.0 mm*"
      },
      {
        "label": "Head height",
        "value": "1.2 mm*"
      },
      {
        "label": "Material",
        "value": "Standard Material (STD)"
      },
      {
        "label": "Surface finish",
        "value": "Standard (as supplied)"
      },
      {
        "label": "Grade",
        "value": "Standard"
      }
    ],
    "related": [
      "e79",
      "e81",
      "e82"
    ],
    "seoTitle": "ULTRA LOW HEAD (HEX) M4 × 12 mm | WELTOQ",
    "seoDescription": "ULTRA LOW HEAD (HEX) M4 × 12 mm · Ultraflat Head Socket Screw. A Standard M4×12 Ultraflat Head Fastener is a metric threaded screw featuring an extra-low-profile, wide cylindrical head with an internal hexagonal (Allen) dri…",
    "keywords": [
      "M4",
      "ultra low head (hex) m4 × 12 mm",
      "fastener",
      "Ultraflat Head Socket Screw",
      "WELTOQ catalogue"
    ],
    "sample": false,
    "featured": false,
    "catalogPage": 33,
    "applications": [
      "Low-profile mechanical assemblies",
      "Precision mechanical equipment",
      "Electronics and compact enclosures",
      "Robotics and automation systems",
      "3D printers and lightweight structures"
    ]
  },
  {
    "id": "e81",
    "sku": "ULTRA-M4-16",
    "name": "ULTRA LOW HEAD (HEX) M4 × 16 mm",
    "slug": "ultra-low-head-hex-m4-16",
    "category": "ultralow-sockets",
    "shortDescription": "ULTRA LOW HEAD (HEX) M4 × 16 mm · Ultraflat Head Socket Screw",
    "fullDescription": "A Standard M4×16 Ultraflat Head Fastener is a metric threaded screw featuring an extra-low-profile, wide head with an internal hexagonal (Allen) drive. It has a nominal thread diameter of 4 mm and a length of 16 mm, measured from the underside of the head to the tip. Its low-profile design makes it suitable for compact mechanical assemblies where reduced head projection and limited installation space are important.",
    "material": "Standard Material (STD)",
    "grade": "Standard",
    "finish": "Standard (as supplied)",
    "diameter": "M4",
    "length": "16 mm",
    "threadType": "Metric coarse",
    "threadPitch": "0.7 mm",
    "standard": "—",
    "strength": "—",
    "propertyClass": "—",
    "fastenerType": "Ultraflat Head Socket Screw",
    "remark": "—",
    "availableSizes": [
      "M4 × 16"
    ],
    "price": 26.4,
    "currency": "INR",
    "moq": 100,
    "stockStatus": "in-stock",
    "images": [
      "/products/catalog/ultraflat-m4x16.jpg"
    ],
    "modelPath": null,
    "specs": [
      {
        "label": "Fastener type",
        "value": "Ultraflat Head Socket Screw"
      },
      {
        "label": "Thread diameter",
        "value": "M4 (4 mm)"
      },
      {
        "label": "Length",
        "value": "16 mm"
      },
      {
        "label": "Thread pitch",
        "value": "0.7 mm"
      },
      {
        "label": "Drive type",
        "value": "Internal Hex"
      },
      {
        "label": "Allen key size",
        "value": "2.5 mm"
      },
      {
        "label": "Head diameter",
        "value": "8.0 mm*"
      },
      {
        "label": "Head height",
        "value": "1.2 mm*"
      },
      {
        "label": "Material",
        "value": "Standard Material (STD)"
      },
      {
        "label": "Surface finish",
        "value": "Standard (as supplied)"
      },
      {
        "label": "Grade",
        "value": "Standard"
      }
    ],
    "related": [
      "e79",
      "e80",
      "e82"
    ],
    "seoTitle": "ULTRA LOW HEAD (HEX) M4 × 16 mm | WELTOQ",
    "seoDescription": "ULTRA LOW HEAD (HEX) M4 × 16 mm · Ultraflat Head Socket Screw. A Standard M4×16 Ultraflat Head Fastener is a metric threaded screw featuring an extra-low-profile, wide head with an internal hexagonal (Allen) drive. It has a…",
    "keywords": [
      "M4",
      "ultra low head (hex) m4 × 16 mm",
      "fastener",
      "Ultraflat Head Socket Screw",
      "WELTOQ catalogue"
    ],
    "sample": false,
    "featured": false,
    "catalogPage": 34,
    "applications": [
      "Low-profile mechanical assemblies",
      "Precision mechanical equipment",
      "Electronics and compact enclosures",
      "Robotics and automation systems",
      "3D printers and lightweight structures"
    ]
  },
  {
    "id": "e82",
    "sku": "ULTRA-M4-20",
    "name": "ULTRA LOW HEAD (HEX) M4 × 20 mm",
    "slug": "ultra-low-head-hex-m4-20",
    "category": "ultralow-sockets",
    "shortDescription": "ULTRA LOW HEAD (HEX) M4 × 20 mm · Ultraflat Head Socket Screw",
    "fullDescription": "A Standard M4×20 Ultraflat Head Fastener is a metric threaded screw featuring an extra-low-profile, wide head with an internal hexagonal (Allen) drive. It has a nominal thread diameter of 4 mm and a length of 20 mm, measured from the underside of the head to the tip. Its low-profile design makes it suitable for compact mechanical assemblies where reduced head projection and limited installation space are important.",
    "material": "Standard Material (STD)",
    "grade": "Standard",
    "finish": "Standard (as supplied)",
    "diameter": "M4",
    "length": "20 mm",
    "threadType": "Metric coarse",
    "threadPitch": "0.7 mm",
    "standard": "—",
    "strength": "—",
    "propertyClass": "—",
    "fastenerType": "Ultraflat Head Socket Screw",
    "remark": "—",
    "availableSizes": [
      "M4 × 20"
    ],
    "price": 28.8,
    "currency": "INR",
    "moq": 100,
    "stockStatus": "in-stock",
    "images": [
      "/products/catalog/ultraflat-m4x20.jpg"
    ],
    "modelPath": null,
    "specs": [
      {
        "label": "Fastener type",
        "value": "Ultraflat Head Socket Screw"
      },
      {
        "label": "Thread diameter",
        "value": "M4 (4 mm)"
      },
      {
        "label": "Length",
        "value": "20 mm"
      },
      {
        "label": "Thread pitch",
        "value": "0.7 mm"
      },
      {
        "label": "Drive type",
        "value": "Internal Hex"
      },
      {
        "label": "Allen key size",
        "value": "2.5 mm"
      },
      {
        "label": "Head diameter",
        "value": "8.0 mm*"
      },
      {
        "label": "Head height",
        "value": "1.2 mm*"
      },
      {
        "label": "Material",
        "value": "Standard Material (STD)"
      },
      {
        "label": "Surface finish",
        "value": "Standard (as supplied)"
      },
      {
        "label": "Grade",
        "value": "Standard"
      }
    ],
    "related": [
      "e79",
      "e80",
      "e81"
    ],
    "seoTitle": "ULTRA LOW HEAD (HEX) M4 × 20 mm | WELTOQ",
    "seoDescription": "ULTRA LOW HEAD (HEX) M4 × 20 mm · Ultraflat Head Socket Screw. A Standard M4×20 Ultraflat Head Fastener is a metric threaded screw featuring an extra-low-profile, wide head with an internal hexagonal (Allen) drive. It has a…",
    "keywords": [
      "M4",
      "ultra low head (hex) m4 × 20 mm",
      "fastener",
      "Ultraflat Head Socket Screw",
      "WELTOQ catalogue"
    ],
    "sample": false,
    "featured": false,
    "catalogPage": 35,
    "applications": [
      "Low-profile mechanical assemblies",
      "Precision mechanical equipment",
      "Electronics and compact enclosures",
      "Robotics and automation systems",
      "3D printers and lightweight structures"
    ]
  },
  {
    "id": "e83",
    "sku": "ULTRA-M4-25",
    "name": "ULTRA LOW HEAD (HEX) M4 × 25 mm",
    "slug": "ultra-low-head-hex-m4-25",
    "category": "ultralow-sockets",
    "shortDescription": "ULTRA LOW HEAD (HEX) M4 × 25 mm · Ultraflat Head Socket Screw",
    "fullDescription": "A Standard M4×25 Ultraflat Head Fastener is a metric threaded screw featuring an extra-low-profile, wide head with an internal hexagonal (Allen) drive. It has a nominal thread diameter of 4 mm and a length of 25 mm, measured from the underside of the head to the tip. Its low-profile design makes it suitable for compact mechanical assemblies where reduced head projection and limited installation space are important.",
    "material": "Standard Material (STD)",
    "grade": "Standard",
    "finish": "Standard (as supplied)",
    "diameter": "M4",
    "length": "25 mm",
    "threadType": "Metric coarse",
    "threadPitch": "0.7 mm",
    "standard": "—",
    "strength": "—",
    "propertyClass": "—",
    "fastenerType": "Ultraflat Head Socket Screw",
    "remark": "—",
    "availableSizes": [
      "M4 × 25"
    ],
    "price": 31.8,
    "currency": "INR",
    "moq": 100,
    "stockStatus": "in-stock",
    "images": [
      "/products/catalog/ultraflat-m4x25.jpg"
    ],
    "modelPath": null,
    "specs": [
      {
        "label": "Fastener type",
        "value": "Ultraflat Head Socket Screw"
      },
      {
        "label": "Thread diameter",
        "value": "M4 (4 mm)"
      },
      {
        "label": "Length",
        "value": "25 mm"
      },
      {
        "label": "Thread pitch",
        "value": "0.7 mm"
      },
      {
        "label": "Drive type",
        "value": "Internal Hex"
      },
      {
        "label": "Allen key size",
        "value": "2.5 mm"
      },
      {
        "label": "Head diameter",
        "value": "8.0 mm*"
      },
      {
        "label": "Head height",
        "value": "1.2 mm*"
      },
      {
        "label": "Material",
        "value": "Standard Material (STD)"
      },
      {
        "label": "Surface finish",
        "value": "Standard (as supplied)"
      },
      {
        "label": "Grade",
        "value": "Standard"
      }
    ],
    "related": [
      "e79",
      "e80",
      "e81"
    ],
    "seoTitle": "ULTRA LOW HEAD (HEX) M4 × 25 mm | WELTOQ",
    "seoDescription": "ULTRA LOW HEAD (HEX) M4 × 25 mm · Ultraflat Head Socket Screw. A Standard M4×25 Ultraflat Head Fastener is a metric threaded screw featuring an extra-low-profile, wide head with an internal hexagonal (Allen) drive. It has a…",
    "keywords": [
      "M4",
      "ultra low head (hex) m4 × 25 mm",
      "fastener",
      "Ultraflat Head Socket Screw",
      "WELTOQ catalogue"
    ],
    "sample": false,
    "featured": false,
    "catalogPage": 36,
    "applications": [
      "Low-profile mechanical assemblies",
      "Precision mechanical equipment",
      "Electronics and compact enclosures",
      "Robotics and automation systems",
      "3D printers and lightweight structures"
    ]
  },
  {
    "id": "e84",
    "sku": "W-M2",
    "name": "M2 Plain Washer",
    "slug": "m2-plain-washer",
    "category": "m2-fasteners",
    "shortDescription": "M2 Plain Washer · DIN 125",
    "fullDescription": "M2 Plain Washer is a plain washer from the WELTOQ catalogue. Manufactured in Standard Material (STD) in grade A4 to standard DIN 125. Supplied in production quantities with exact technical data and a matching material/grade selection.",
    "material": "Standard Material (STD)",
    "grade": "A4",
    "finish": "Standard (as supplied)",
    "diameter": "M2",
    "length": "—",
    "threadType": "—",
    "threadPitch": "—",
    "standard": "DIN 125",
    "strength": "—",
    "propertyClass": "—",
    "fastenerType": "Plain Washer",
    "remark": "PLAIN WASHER",
    "availableSizes": [
      "M2"
    ],
    "price": 1.5,
    "currency": "INR",
    "moq": 100,
    "stockStatus": "in-stock",
    "images": [
      "/products/catalog/washer-m2.jpg"
    ],
    "modelPath": null,
    "specs": [
      {
        "label": "Fastener type",
        "value": "Plain Washer"
      },
      {
        "label": "Standard",
        "value": "DIN 125"
      },
      {
        "label": "Thread diameter",
        "value": "M2 (2 mm)"
      },
      {
        "label": "Material",
        "value": "Standard Material (STD)"
      },
      {
        "label": "Grade",
        "value": "A4"
      },
      {
        "label": "Finish",
        "value": "Standard (as supplied)"
      },
      {
        "label": "Remark",
        "value": "PLAIN WASHER"
      }
    ],
    "related": [
      "e01",
      "e02",
      "e03"
    ],
    "seoTitle": "M2 Plain Washer | WELTOQ",
    "seoDescription": "M2 Plain Washer is a plain washer from the WELTOQ catalogue. Manufactured in Standard Material (STD) in grade A4 to standard DIN 125. Supplied in…",
    "keywords": [
      "M2",
      "m2 plain washer",
      "din 125",
      "Plain Washer",
      "WELTOQ catalogue"
    ],
    "sample": false,
    "featured": false,
    "catalogPage": 59,
    "catalogIntro": "A Standard M2 plain washer is a flat, circular metal disc with a central hole, used under a nut or bolt head to spread the clamping load and protect the mating surface. It conforms to DIN 125 and is manufactured from A4 stainless steel.",
    "applications": [
      "Distributing bolt and nut load",
      "Protecting soft or painted surfaces",
      "Electrical and electronic assemblies",
      "Robotics and precision mechanisms",
      "General mechanical assemblies"
    ]
  },
  {
    "id": "e85",
    "sku": "PT-M3X10",
    "name": "M3 Phillips Truss Head Screw × 10 mm",
    "slug": "m3-phillips-truss-head-screw-10-mm",
    "category": "m3-fasteners",
    "shortDescription": "M3 Phillips Truss Head Screw × 10 mm · JIS B1111",
    "fullDescription": "M3 Phillips Truss Head Screw × 10 mm is a phillips head screw from the WELTOQ catalogue. Manufactured in Standard Material (STD) in grade A2 to standard JIS B1111, and a nominal size of M3 × 10 mm. Supplied in production quantities with exact technical data and a matching material/grade selection.",
    "material": "Standard Material (STD)",
    "grade": "A2",
    "finish": "Standard (as supplied)",
    "diameter": "M3",
    "length": "10 mm",
    "threadType": "Metric coarse",
    "threadPitch": "0.5 mm",
    "standard": "JIS B1111",
    "strength": "700 N/mm²",
    "propertyClass": "—",
    "fastenerType": "Phillips Head Screw",
    "remark": "Mushroom HEAD",
    "availableSizes": [
      "M3 × 10"
    ],
    "price": 5.2,
    "currency": "INR",
    "moq": 100,
    "stockStatus": "in-stock",
    "images": [
      "/products/catalog/truss-m3x10.jpg"
    ],
    "modelPath": null,
    "specs": [
      {
        "label": "Fastener type",
        "value": "Phillips Head Screw"
      },
      {
        "label": "Standard",
        "value": "JIS B1111"
      },
      {
        "label": "Thread diameter",
        "value": "M3 (3 mm)"
      },
      {
        "label": "Length",
        "value": "10 mm"
      },
      {
        "label": "Thread pitch",
        "value": "0.5 mm"
      },
      {
        "label": "Material",
        "value": "Standard Material (STD)"
      },
      {
        "label": "Grade",
        "value": "A2"
      },
      {
        "label": "Finish",
        "value": "Standard (as supplied)"
      },
      {
        "label": "Strength",
        "value": "700 N/mm²"
      },
      {
        "label": "Remark",
        "value": "Mushroom HEAD"
      }
    ],
    "related": [
      "e06",
      "e07",
      "e08"
    ],
    "seoTitle": "M3 Phillips Truss Head Screw × 10 mm | WELTOQ",
    "seoDescription": "M3 Phillips Truss Head Screw × 10 mm is a phillips head screw from the WELTOQ catalogue. Manufactured in Standard Material (STD) in grade A2 to s…",
    "keywords": [
      "M3",
      "m3 phillips truss head screw × 10 mm",
      "jis b1111",
      "Phillips Head Screw",
      "WELTOQ catalogue"
    ],
    "sample": false,
    "featured": false,
    "catalogPage": 11,
    "catalogIntro": "A Standard M3×10 Phillips Truss Head Screw is a metric machine screw with a wide, low-profile mushroom head and a Phillips cross recess. The large bearing area spreads clamping force across panels and thin components.",
    "applications": [
      "Sheet-metal and panel assemblies",
      "Plastic and electronic enclosures",
      "Brackets and mounting plates",
      "Appliances and light machinery",
      "General assembly work"
    ]
  },
  {
    "id": "e86",
    "sku": "PT-M3X12",
    "name": "M3 Phillips Truss Head Screw × 12 mm",
    "slug": "m3-phillips-truss-head-screw-12-mm",
    "category": "m3-fasteners",
    "shortDescription": "M3 Phillips Truss Head Screw × 12 mm · JIS B1111",
    "fullDescription": "M3 Phillips Truss Head Screw × 12 mm is a phillips head screw from the WELTOQ catalogue. Manufactured in Standard Material (STD) in grade A2 to standard JIS B1111, and a nominal size of M3 × 12 mm. Supplied in production quantities with exact technical data and a matching material/grade selection.",
    "material": "Standard Material (STD)",
    "grade": "A2",
    "finish": "Standard (as supplied)",
    "diameter": "M3",
    "length": "12 mm",
    "threadType": "Metric coarse",
    "threadPitch": "0.5 mm",
    "standard": "JIS B1111",
    "strength": "700 N/mm²",
    "propertyClass": "—",
    "fastenerType": "Phillips Head Screw",
    "remark": "Mushroom HEAD",
    "availableSizes": [
      "M3 × 12"
    ],
    "price": 5.5,
    "currency": "INR",
    "moq": 100,
    "stockStatus": "in-stock",
    "images": [
      "/products/catalog/truss-m3x12.jpg"
    ],
    "modelPath": null,
    "specs": [
      {
        "label": "Fastener type",
        "value": "Phillips Head Screw"
      },
      {
        "label": "Standard",
        "value": "JIS B1111"
      },
      {
        "label": "Thread diameter",
        "value": "M3 (3 mm)"
      },
      {
        "label": "Length",
        "value": "12 mm"
      },
      {
        "label": "Thread pitch",
        "value": "0.5 mm"
      },
      {
        "label": "Material",
        "value": "Standard Material (STD)"
      },
      {
        "label": "Grade",
        "value": "A2"
      },
      {
        "label": "Finish",
        "value": "Standard (as supplied)"
      },
      {
        "label": "Strength",
        "value": "700 N/mm²"
      },
      {
        "label": "Remark",
        "value": "Mushroom HEAD"
      }
    ],
    "related": [
      "e06",
      "e07",
      "e08"
    ],
    "seoTitle": "M3 Phillips Truss Head Screw × 12 mm | WELTOQ",
    "seoDescription": "M3 Phillips Truss Head Screw × 12 mm is a phillips head screw from the WELTOQ catalogue. Manufactured in Standard Material (STD) in grade A2 to s…",
    "keywords": [
      "M3",
      "m3 phillips truss head screw × 12 mm",
      "jis b1111",
      "Phillips Head Screw",
      "WELTOQ catalogue"
    ],
    "sample": false,
    "featured": false,
    "catalogPage": 12,
    "catalogIntro": "A Standard M3×12 Phillips Truss Head Screw is a metric machine screw with a wide, low-profile mushroom head and a Phillips cross recess. The large bearing area spreads clamping force across panels and thin components.",
    "applications": [
      "Sheet-metal and panel assemblies",
      "Plastic and electronic enclosures",
      "Brackets and mounting plates",
      "Appliances and light machinery",
      "General assembly work"
    ]
  },
  {
    "id": "e87",
    "sku": "PT-M3X16",
    "name": "M3 Phillips Truss Head Screw × 16 mm",
    "slug": "m3-phillips-truss-head-screw-16-mm",
    "category": "m3-fasteners",
    "shortDescription": "M3 Phillips Truss Head Screw × 16 mm · JIS B1111",
    "fullDescription": "M3 Phillips Truss Head Screw × 16 mm is a phillips head screw from the WELTOQ catalogue. Manufactured in Standard Material (STD) in grade A2 to standard JIS B1111, and a nominal size of M3 × 16 mm. Supplied in production quantities with exact technical data and a matching material/grade selection.",
    "material": "Standard Material (STD)",
    "grade": "A2",
    "finish": "Standard (as supplied)",
    "diameter": "M3",
    "length": "16 mm",
    "threadType": "Metric coarse",
    "threadPitch": "0.5 mm",
    "standard": "JIS B1111",
    "strength": "700 N/mm²",
    "propertyClass": "—",
    "fastenerType": "Phillips Head Screw",
    "remark": "Mushroom HEAD",
    "availableSizes": [
      "M3 × 16"
    ],
    "price": 6.1,
    "currency": "INR",
    "moq": 100,
    "stockStatus": "in-stock",
    "images": [
      "/products/catalog/truss-m3x16.jpg"
    ],
    "modelPath": null,
    "specs": [
      {
        "label": "Fastener type",
        "value": "Phillips Head Screw"
      },
      {
        "label": "Standard",
        "value": "JIS B1111"
      },
      {
        "label": "Thread diameter",
        "value": "M3 (3 mm)"
      },
      {
        "label": "Length",
        "value": "16 mm"
      },
      {
        "label": "Thread pitch",
        "value": "0.5 mm"
      },
      {
        "label": "Material",
        "value": "Standard Material (STD)"
      },
      {
        "label": "Grade",
        "value": "A2"
      },
      {
        "label": "Finish",
        "value": "Standard (as supplied)"
      },
      {
        "label": "Strength",
        "value": "700 N/mm²"
      },
      {
        "label": "Remark",
        "value": "Mushroom HEAD"
      }
    ],
    "related": [
      "e06",
      "e07",
      "e08"
    ],
    "seoTitle": "M3 Phillips Truss Head Screw × 16 mm | WELTOQ",
    "seoDescription": "M3 Phillips Truss Head Screw × 16 mm is a phillips head screw from the WELTOQ catalogue. Manufactured in Standard Material (STD) in grade A2 to s…",
    "keywords": [
      "M3",
      "m3 phillips truss head screw × 16 mm",
      "jis b1111",
      "Phillips Head Screw",
      "WELTOQ catalogue"
    ],
    "sample": false,
    "featured": false,
    "catalogPage": 13,
    "catalogIntro": "A Standard M3×16 Phillips Truss Head Screw is a metric machine screw with a wide, low-profile mushroom head and a Phillips cross recess. The large bearing area spreads clamping force across panels and thin components.",
    "applications": [
      "Sheet-metal and panel assemblies",
      "Plastic and electronic enclosures",
      "Brackets and mounting plates",
      "Appliances and light machinery",
      "General assembly work"
    ]
  },
  {
    "id": "e88",
    "sku": "PT-M3X20",
    "name": "M3 Phillips Truss Head Screw × 20 mm",
    "slug": "m3-phillips-truss-head-screw-20-mm",
    "category": "m3-fasteners",
    "shortDescription": "M3 Phillips Truss Head Screw × 20 mm · JIS B1111",
    "fullDescription": "M3 Phillips Truss Head Screw × 20 mm is a phillips head screw from the WELTOQ catalogue. Manufactured in Standard Material (STD) in grade A2 to standard JIS B1111, and a nominal size of M3 × 20 mm. Supplied in production quantities with exact technical data and a matching material/grade selection.",
    "material": "Standard Material (STD)",
    "grade": "A2",
    "finish": "Standard (as supplied)",
    "diameter": "M3",
    "length": "20 mm",
    "threadType": "Metric coarse",
    "threadPitch": "0.5 mm",
    "standard": "JIS B1111",
    "strength": "700 N/mm²",
    "propertyClass": "—",
    "fastenerType": "Phillips Head Screw",
    "remark": "Mushroom HEAD",
    "availableSizes": [
      "M3 × 20"
    ],
    "price": 6.7,
    "currency": "INR",
    "moq": 100,
    "stockStatus": "in-stock",
    "images": [
      "/products/catalog/truss-m3x20.jpg"
    ],
    "modelPath": null,
    "specs": [
      {
        "label": "Fastener type",
        "value": "Phillips Head Screw"
      },
      {
        "label": "Standard",
        "value": "JIS B1111"
      },
      {
        "label": "Thread diameter",
        "value": "M3 (3 mm)"
      },
      {
        "label": "Length",
        "value": "20 mm"
      },
      {
        "label": "Thread pitch",
        "value": "0.5 mm"
      },
      {
        "label": "Material",
        "value": "Standard Material (STD)"
      },
      {
        "label": "Grade",
        "value": "A2"
      },
      {
        "label": "Finish",
        "value": "Standard (as supplied)"
      },
      {
        "label": "Strength",
        "value": "700 N/mm²"
      },
      {
        "label": "Remark",
        "value": "Mushroom HEAD"
      }
    ],
    "related": [
      "e06",
      "e07",
      "e08"
    ],
    "seoTitle": "M3 Phillips Truss Head Screw × 20 mm | WELTOQ",
    "seoDescription": "M3 Phillips Truss Head Screw × 20 mm is a phillips head screw from the WELTOQ catalogue. Manufactured in Standard Material (STD) in grade A2 to s…",
    "keywords": [
      "M3",
      "m3 phillips truss head screw × 20 mm",
      "jis b1111",
      "Phillips Head Screw",
      "WELTOQ catalogue"
    ],
    "sample": false,
    "featured": false,
    "catalogPage": 14,
    "catalogIntro": "A Standard M3×20 Phillips Truss Head Screw is a metric machine screw with a wide, low-profile mushroom head and a Phillips cross recess. The large bearing area spreads clamping force across panels and thin components.",
    "applications": [
      "Sheet-metal and panel assemblies",
      "Plastic and electronic enclosures",
      "Brackets and mounting plates",
      "Appliances and light machinery",
      "General assembly work"
    ]
  },
  {
    "id": "e89",
    "sku": "PS-M3X10",
    "name": "M3 Phillips Slot Head Screw × 10 mm",
    "slug": "m3-phillips-slot-head-screw-10-mm",
    "category": "m3-fasteners",
    "shortDescription": "M3 Phillips Slot Head Screw × 10 mm · JIS B1111",
    "fullDescription": "M3 Phillips Slot Head Screw × 10 mm is a phillips head screw from the WELTOQ catalogue. Manufactured in Standard Material (STD) in grade A2 to standard JIS B1111, and a nominal size of M3 × 10 mm. Supplied in production quantities with exact technical data and a matching material/grade selection.",
    "material": "Standard Material (STD)",
    "grade": "A2",
    "finish": "Standard (as supplied)",
    "diameter": "M3",
    "length": "10 mm",
    "threadType": "Metric coarse",
    "threadPitch": "0.5 mm",
    "standard": "JIS B1111",
    "strength": "700 N/mm²",
    "propertyClass": "—",
    "fastenerType": "Phillips Head Screw",
    "remark": "Mushroom HEAD",
    "availableSizes": [
      "M3 × 10"
    ],
    "price": 5.2,
    "currency": "INR",
    "moq": 100,
    "stockStatus": "in-stock",
    "images": [
      "/products/catalog/slot-m3x10.jpg"
    ],
    "modelPath": null,
    "specs": [
      {
        "label": "Fastener type",
        "value": "Phillips Head Screw"
      },
      {
        "label": "Standard",
        "value": "JIS B1111"
      },
      {
        "label": "Thread diameter",
        "value": "M3 (3 mm)"
      },
      {
        "label": "Length",
        "value": "10 mm"
      },
      {
        "label": "Thread pitch",
        "value": "0.5 mm"
      },
      {
        "label": "Material",
        "value": "Standard Material (STD)"
      },
      {
        "label": "Grade",
        "value": "A2"
      },
      {
        "label": "Finish",
        "value": "Standard (as supplied)"
      },
      {
        "label": "Strength",
        "value": "700 N/mm²"
      },
      {
        "label": "Remark",
        "value": "Mushroom HEAD"
      }
    ],
    "related": [
      "e06",
      "e07",
      "e08"
    ],
    "seoTitle": "M3 Phillips Slot Head Screw × 10 mm | WELTOQ",
    "seoDescription": "M3 Phillips Slot Head Screw × 10 mm is a phillips head screw from the WELTOQ catalogue. Manufactured in Standard Material (STD) in grade A2 to st…",
    "keywords": [
      "M3",
      "m3 phillips slot head screw × 10 mm",
      "jis b1111",
      "Phillips Head Screw",
      "WELTOQ catalogue"
    ],
    "sample": false,
    "featured": false,
    "catalogPage": 15,
    "catalogIntro": "A Standard M3×10 Phillips Slot Head Screw is a metric machine screw with a wide, low-profile mushroom head and a single slotted drive. The broad head spreads clamping force across panels and thin components.",
    "applications": [
      "Sheet-metal and panel assemblies",
      "Plastic and electronic enclosures",
      "Brackets and mounting plates",
      "Appliances and light machinery",
      "General assembly work"
    ]
  },
  {
    "id": "e90",
    "sku": "PS-M3X12",
    "name": "M3 Phillips Slot Head Screw × 12 mm",
    "slug": "m3-phillips-slot-head-screw-12-mm",
    "category": "m3-fasteners",
    "shortDescription": "M3 Phillips Slot Head Screw × 12 mm · JIS B1111",
    "fullDescription": "M3 Phillips Slot Head Screw × 12 mm is a phillips head screw from the WELTOQ catalogue. Manufactured in Standard Material (STD) in grade A2 to standard JIS B1111, and a nominal size of M3 × 12 mm. Supplied in production quantities with exact technical data and a matching material/grade selection.",
    "material": "Standard Material (STD)",
    "grade": "A2",
    "finish": "Standard (as supplied)",
    "diameter": "M3",
    "length": "12 mm",
    "threadType": "Metric coarse",
    "threadPitch": "0.5 mm",
    "standard": "JIS B1111",
    "strength": "700 N/mm²",
    "propertyClass": "—",
    "fastenerType": "Phillips Head Screw",
    "remark": "Mushroom HEAD",
    "availableSizes": [
      "M3 × 12"
    ],
    "price": 5.5,
    "currency": "INR",
    "moq": 100,
    "stockStatus": "in-stock",
    "images": [
      "/products/catalog/slot-m3x12.jpg"
    ],
    "modelPath": null,
    "specs": [
      {
        "label": "Fastener type",
        "value": "Phillips Head Screw"
      },
      {
        "label": "Standard",
        "value": "JIS B1111"
      },
      {
        "label": "Thread diameter",
        "value": "M3 (3 mm)"
      },
      {
        "label": "Length",
        "value": "12 mm"
      },
      {
        "label": "Thread pitch",
        "value": "0.5 mm"
      },
      {
        "label": "Material",
        "value": "Standard Material (STD)"
      },
      {
        "label": "Grade",
        "value": "A2"
      },
      {
        "label": "Finish",
        "value": "Standard (as supplied)"
      },
      {
        "label": "Strength",
        "value": "700 N/mm²"
      },
      {
        "label": "Remark",
        "value": "Mushroom HEAD"
      }
    ],
    "related": [
      "e06",
      "e07",
      "e08"
    ],
    "seoTitle": "M3 Phillips Slot Head Screw × 12 mm | WELTOQ",
    "seoDescription": "M3 Phillips Slot Head Screw × 12 mm is a phillips head screw from the WELTOQ catalogue. Manufactured in Standard Material (STD) in grade A2 to st…",
    "keywords": [
      "M3",
      "m3 phillips slot head screw × 12 mm",
      "jis b1111",
      "Phillips Head Screw",
      "WELTOQ catalogue"
    ],
    "sample": false,
    "featured": false,
    "catalogPage": 16,
    "catalogIntro": "A Standard M3×12 Phillips Slot Head Screw is a metric machine screw with a wide, low-profile mushroom head and a single slotted drive. The broad head spreads clamping force across panels and thin components.",
    "applications": [
      "Sheet-metal and panel assemblies",
      "Plastic and electronic enclosures",
      "Brackets and mounting plates",
      "Appliances and light machinery",
      "General assembly work"
    ]
  },
  {
    "id": "e91",
    "sku": "PS-M3X16",
    "name": "M3 Phillips Slot Head Screw × 16 mm",
    "slug": "m3-phillips-slot-head-screw-16-mm",
    "category": "m3-fasteners",
    "shortDescription": "M3 Phillips Slot Head Screw × 16 mm · JIS B1111",
    "fullDescription": "M3 Phillips Slot Head Screw × 16 mm is a phillips head screw from the WELTOQ catalogue. Manufactured in Standard Material (STD) in grade A2 to standard JIS B1111, and a nominal size of M3 × 16 mm. Supplied in production quantities with exact technical data and a matching material/grade selection.",
    "material": "Standard Material (STD)",
    "grade": "A2",
    "finish": "Standard (as supplied)",
    "diameter": "M3",
    "length": "16 mm",
    "threadType": "Metric coarse",
    "threadPitch": "0.5 mm",
    "standard": "JIS B1111",
    "strength": "700 N/mm²",
    "propertyClass": "—",
    "fastenerType": "Phillips Head Screw",
    "remark": "Mushroom HEAD",
    "availableSizes": [
      "M3 × 16"
    ],
    "price": 6.1,
    "currency": "INR",
    "moq": 100,
    "stockStatus": "in-stock",
    "images": [
      "/products/catalog/slot-m3x16.jpg"
    ],
    "modelPath": null,
    "specs": [
      {
        "label": "Fastener type",
        "value": "Phillips Head Screw"
      },
      {
        "label": "Standard",
        "value": "JIS B1111"
      },
      {
        "label": "Thread diameter",
        "value": "M3 (3 mm)"
      },
      {
        "label": "Length",
        "value": "16 mm"
      },
      {
        "label": "Thread pitch",
        "value": "0.5 mm"
      },
      {
        "label": "Material",
        "value": "Standard Material (STD)"
      },
      {
        "label": "Grade",
        "value": "A2"
      },
      {
        "label": "Finish",
        "value": "Standard (as supplied)"
      },
      {
        "label": "Strength",
        "value": "700 N/mm²"
      },
      {
        "label": "Remark",
        "value": "Mushroom HEAD"
      }
    ],
    "related": [
      "e06",
      "e07",
      "e08"
    ],
    "seoTitle": "M3 Phillips Slot Head Screw × 16 mm | WELTOQ",
    "seoDescription": "M3 Phillips Slot Head Screw × 16 mm is a phillips head screw from the WELTOQ catalogue. Manufactured in Standard Material (STD) in grade A2 to st…",
    "keywords": [
      "M3",
      "m3 phillips slot head screw × 16 mm",
      "jis b1111",
      "Phillips Head Screw",
      "WELTOQ catalogue"
    ],
    "sample": false,
    "featured": false,
    "catalogPage": 17,
    "catalogIntro": "A Standard M3×16 Phillips Slot Head Screw is a metric machine screw with a wide, low-profile mushroom head and a single slotted drive. The broad head spreads clamping force across panels and thin components.",
    "applications": [
      "Sheet-metal and panel assemblies",
      "Plastic and electronic enclosures",
      "Brackets and mounting plates",
      "Appliances and light machinery",
      "General assembly work"
    ]
  },
  {
    "id": "e92",
    "sku": "PS-M3X20",
    "name": "M3 Phillips Slot Head Screw × 20 mm",
    "slug": "m3-phillips-slot-head-screw-20-mm",
    "category": "m3-fasteners",
    "shortDescription": "M3 Phillips Slot Head Screw × 20 mm · JIS B1111",
    "fullDescription": "M3 Phillips Slot Head Screw × 20 mm is a phillips head screw from the WELTOQ catalogue. Manufactured in Standard Material (STD) in grade A2 to standard JIS B1111, and a nominal size of M3 × 20 mm. Supplied in production quantities with exact technical data and a matching material/grade selection.",
    "material": "Standard Material (STD)",
    "grade": "A2",
    "finish": "Standard (as supplied)",
    "diameter": "M3",
    "length": "20 mm",
    "threadType": "Metric coarse",
    "threadPitch": "0.5 mm",
    "standard": "JIS B1111",
    "strength": "700 N/mm²",
    "propertyClass": "—",
    "fastenerType": "Phillips Head Screw",
    "remark": "Mushroom HEAD",
    "availableSizes": [
      "M3 × 20"
    ],
    "price": 6.7,
    "currency": "INR",
    "moq": 100,
    "stockStatus": "in-stock",
    "images": [
      "/products/catalog/slot-m3x20.jpg"
    ],
    "modelPath": null,
    "specs": [
      {
        "label": "Fastener type",
        "value": "Phillips Head Screw"
      },
      {
        "label": "Standard",
        "value": "JIS B1111"
      },
      {
        "label": "Thread diameter",
        "value": "M3 (3 mm)"
      },
      {
        "label": "Length",
        "value": "20 mm"
      },
      {
        "label": "Thread pitch",
        "value": "0.5 mm"
      },
      {
        "label": "Material",
        "value": "Standard Material (STD)"
      },
      {
        "label": "Grade",
        "value": "A2"
      },
      {
        "label": "Finish",
        "value": "Standard (as supplied)"
      },
      {
        "label": "Strength",
        "value": "700 N/mm²"
      },
      {
        "label": "Remark",
        "value": "Mushroom HEAD"
      }
    ],
    "related": [
      "e06",
      "e07",
      "e08"
    ],
    "seoTitle": "M3 Phillips Slot Head Screw × 20 mm | WELTOQ",
    "seoDescription": "M3 Phillips Slot Head Screw × 20 mm is a phillips head screw from the WELTOQ catalogue. Manufactured in Standard Material (STD) in grade A2 to st…",
    "keywords": [
      "M3",
      "m3 phillips slot head screw × 20 mm",
      "jis b1111",
      "Phillips Head Screw",
      "WELTOQ catalogue"
    ],
    "sample": false,
    "featured": false,
    "catalogPage": 18,
    "catalogIntro": "A Standard M3×20 Phillips Slot Head Screw is a metric machine screw with a wide, low-profile mushroom head and a single slotted drive. The broad head spreads clamping force across panels and thin components.",
    "applications": [
      "Sheet-metal and panel assemblies",
      "Plastic and electronic enclosures",
      "Brackets and mounting plates",
      "Appliances and light machinery",
      "General assembly work"
    ]
  },
  {
    "id": "e93",
    "sku": "W-M3",
    "name": "M3 Plain Washer",
    "slug": "m3-plain-washer",
    "category": "m3-fasteners",
    "shortDescription": "M3 Plain Washer · DIN 125",
    "fullDescription": "M3 Plain Washer is a plain washer from the WELTOQ catalogue. Manufactured in Standard Material (STD) in grade A4 to standard DIN 125. Supplied in production quantities with exact technical data and a matching material/grade selection.",
    "material": "Standard Material (STD)",
    "grade": "A4",
    "finish": "Standard (as supplied)",
    "diameter": "M3",
    "length": "—",
    "threadType": "—",
    "threadPitch": "—",
    "standard": "DIN 125",
    "strength": "—",
    "propertyClass": "—",
    "fastenerType": "Plain Washer",
    "remark": "—",
    "availableSizes": [
      "M3"
    ],
    "price": 1.1,
    "currency": "INR",
    "moq": 100,
    "stockStatus": "in-stock",
    "images": [
      "/products/catalog/washer-m3.jpg"
    ],
    "modelPath": null,
    "specs": [
      {
        "label": "Fastener type",
        "value": "Plain Washer"
      },
      {
        "label": "Standard",
        "value": "DIN 125"
      },
      {
        "label": "Thread diameter",
        "value": "M3 (3 mm)"
      },
      {
        "label": "Material",
        "value": "Standard Material (STD)"
      },
      {
        "label": "Grade",
        "value": "A4"
      },
      {
        "label": "Finish",
        "value": "Standard (as supplied)"
      }
    ],
    "related": [
      "e06",
      "e07",
      "e08"
    ],
    "seoTitle": "M3 Plain Washer | WELTOQ",
    "seoDescription": "M3 Plain Washer is a plain washer from the WELTOQ catalogue. Manufactured in Standard Material (STD) in grade A4 to standard DIN 125. Supplied in…",
    "keywords": [
      "M3",
      "m3 plain washer",
      "din 125",
      "Plain Washer",
      "WELTOQ catalogue"
    ],
    "sample": false,
    "featured": false,
    "catalogPage": 61,
    "catalogIntro": "A Standard M3 plain washer is a flat, circular metal disc with a central hole, used under a nut or bolt head to spread the clamping load and protect the mating surface. It conforms to DIN 125 and is manufactured from A4 stainless steel.",
    "applications": [
      "Distributing bolt and nut load",
      "Protecting soft or painted surfaces",
      "Electrical and electronic assemblies",
      "Robotics and precision mechanisms",
      "General mechanical assemblies"
    ]
  },
  {
    "id": "e94",
    "sku": "TR-M3",
    "name": "M3 Threaded Rivet",
    "slug": "m3-threaded-rivet",
    "category": "m3-fasteners",
    "shortDescription": "M3 Threaded Rivet",
    "fullDescription": "M3 Threaded Rivet is a threaded rivet from the WELTOQ catalogue. Manufactured in Standard Material (STD). Supplied in production quantities with exact technical data and a matching material/grade selection.",
    "material": "Standard Material (STD)",
    "grade": "Standard",
    "finish": "Standard (as supplied)",
    "diameter": "M3",
    "length": "—",
    "threadType": "Metric coarse",
    "threadPitch": "0.5 mm",
    "standard": "—",
    "strength": "—",
    "propertyClass": "—",
    "fastenerType": "Threaded Rivet",
    "remark": "—",
    "availableSizes": [
      "M3"
    ],
    "price": 2.1,
    "currency": "INR",
    "moq": 100,
    "stockStatus": "in-stock",
    "images": [
      "/products/catalog/rivet-m3.jpg"
    ],
    "modelPath": null,
    "specs": [
      {
        "label": "Fastener type",
        "value": "Threaded Rivet"
      },
      {
        "label": "Thread diameter",
        "value": "M3 (3 mm)"
      },
      {
        "label": "Thread pitch",
        "value": "0.5 mm"
      },
      {
        "label": "Material",
        "value": "Standard Material (STD)"
      },
      {
        "label": "Grade",
        "value": "Standard"
      },
      {
        "label": "Finish",
        "value": "Standard (as supplied)"
      }
    ],
    "related": [
      "e06",
      "e07",
      "e08"
    ],
    "seoTitle": "M3 Threaded Rivet | WELTOQ",
    "seoDescription": "M3 Threaded Rivet is a threaded rivet from the WELTOQ catalogue. Manufactured in Standard Material (STD). Supplied in production quantities with…",
    "keywords": [
      "M3",
      "m3 threaded rivet",
      "Threaded Rivet",
      "WELTOQ catalogue"
    ],
    "sample": false,
    "featured": false,
    "catalogPage": 62,
    "catalogIntro": "A Standard M3 threaded rivet is a blind-installed threaded insert that provides strong, reusable metal threads in thin sheet material. It is set from one side with a rivet nut tool, leaving a flush or low-profile finish.",
    "applications": [
      "Thin sheet-metal assemblies",
      "Enclosures and covers",
      "Automotive and appliance panels",
      "Modular frames and profiles",
      "Serviceable bolted joints"
    ]
  },
  {
    "id": "e95",
    "sku": "PT-M4X10",
    "name": "M4 Phillips Truss Head Screw × 10 mm",
    "slug": "m4-phillips-truss-head-screw-10-mm",
    "category": "m4-fasteners",
    "shortDescription": "M4 Phillips Truss Head Screw × 10 mm · JIS B1111",
    "fullDescription": "M4 Phillips Truss Head Screw × 10 mm is a phillips head screw from the WELTOQ catalogue. Manufactured in Standard Material (STD) in grade A2 to standard JIS B1111, and a nominal size of M4 × 10 mm. Supplied in production quantities with exact technical data and a matching material/grade selection.",
    "material": "Standard Material (STD)",
    "grade": "A2",
    "finish": "Standard (as supplied)",
    "diameter": "M4",
    "length": "10 mm",
    "threadType": "Metric coarse",
    "threadPitch": "0.7 mm",
    "standard": "JIS B1111",
    "strength": "700 N/mm²",
    "propertyClass": "—",
    "fastenerType": "Phillips Head Screw",
    "remark": "Mushroom HEAD",
    "availableSizes": [
      "M4 × 10"
    ],
    "price": 5.8,
    "currency": "INR",
    "moq": 100,
    "stockStatus": "in-stock",
    "images": [
      "/products/catalog/truss-m4x10.jpg"
    ],
    "modelPath": null,
    "specs": [
      {
        "label": "Fastener type",
        "value": "Phillips Head Screw"
      },
      {
        "label": "Standard",
        "value": "JIS B1111"
      },
      {
        "label": "Thread diameter",
        "value": "M4 (4 mm)"
      },
      {
        "label": "Length",
        "value": "10 mm"
      },
      {
        "label": "Thread pitch",
        "value": "0.7 mm"
      },
      {
        "label": "Material",
        "value": "Standard Material (STD)"
      },
      {
        "label": "Grade",
        "value": "A2"
      },
      {
        "label": "Finish",
        "value": "Standard (as supplied)"
      },
      {
        "label": "Strength",
        "value": "700 N/mm²"
      },
      {
        "label": "Remark",
        "value": "Mushroom HEAD"
      }
    ],
    "related": [
      "e24",
      "e25",
      "e26"
    ],
    "seoTitle": "M4 Phillips Truss Head Screw × 10 mm | WELTOQ",
    "seoDescription": "M4 Phillips Truss Head Screw × 10 mm is a phillips head screw from the WELTOQ catalogue. Manufactured in Standard Material (STD) in grade A2 to s…",
    "keywords": [
      "M4",
      "m4 phillips truss head screw × 10 mm",
      "jis b1111",
      "Phillips Head Screw",
      "WELTOQ catalogue"
    ],
    "sample": false,
    "featured": false,
    "catalogPage": 26,
    "catalogIntro": "A Standard M4×10 Phillips Truss Head Screw is a metric machine screw with a wide, low-profile mushroom head and a Phillips cross recess. The large bearing area spreads clamping force across panels and thin components.",
    "applications": [
      "Sheet-metal and panel assemblies",
      "Plastic and electronic enclosures",
      "Brackets and mounting plates",
      "Appliances and light machinery",
      "General assembly work"
    ]
  },
  {
    "id": "e96",
    "sku": "PT-M4X12",
    "name": "M4 Phillips Truss Head Screw × 12 mm",
    "slug": "m4-phillips-truss-head-screw-12-mm",
    "category": "m4-fasteners",
    "shortDescription": "M4 Phillips Truss Head Screw × 12 mm · JIS B1111",
    "fullDescription": "M4 Phillips Truss Head Screw × 12 mm is a phillips head screw from the WELTOQ catalogue. Manufactured in Standard Material (STD) in grade A2 to standard JIS B1111, and a nominal size of M4 × 12 mm. Supplied in production quantities with exact technical data and a matching material/grade selection.",
    "material": "Standard Material (STD)",
    "grade": "A2",
    "finish": "Standard (as supplied)",
    "diameter": "M4",
    "length": "12 mm",
    "threadType": "Metric coarse",
    "threadPitch": "0.7 mm",
    "standard": "JIS B1111",
    "strength": "700 N/mm²",
    "propertyClass": "—",
    "fastenerType": "Phillips Head Screw",
    "remark": "Mushroom HEAD",
    "availableSizes": [
      "M4 × 12"
    ],
    "price": 6.1,
    "currency": "INR",
    "moq": 100,
    "stockStatus": "in-stock",
    "images": [
      "/products/catalog/truss-m4x12.jpg"
    ],
    "modelPath": null,
    "specs": [
      {
        "label": "Fastener type",
        "value": "Phillips Head Screw"
      },
      {
        "label": "Standard",
        "value": "JIS B1111"
      },
      {
        "label": "Thread diameter",
        "value": "M4 (4 mm)"
      },
      {
        "label": "Length",
        "value": "12 mm"
      },
      {
        "label": "Thread pitch",
        "value": "0.7 mm"
      },
      {
        "label": "Material",
        "value": "Standard Material (STD)"
      },
      {
        "label": "Grade",
        "value": "A2"
      },
      {
        "label": "Finish",
        "value": "Standard (as supplied)"
      },
      {
        "label": "Strength",
        "value": "700 N/mm²"
      },
      {
        "label": "Remark",
        "value": "Mushroom HEAD"
      }
    ],
    "related": [
      "e24",
      "e25",
      "e26"
    ],
    "seoTitle": "M4 Phillips Truss Head Screw × 12 mm | WELTOQ",
    "seoDescription": "M4 Phillips Truss Head Screw × 12 mm is a phillips head screw from the WELTOQ catalogue. Manufactured in Standard Material (STD) in grade A2 to s…",
    "keywords": [
      "M4",
      "m4 phillips truss head screw × 12 mm",
      "jis b1111",
      "Phillips Head Screw",
      "WELTOQ catalogue"
    ],
    "sample": false,
    "featured": false,
    "catalogPage": 27,
    "catalogIntro": "A Standard M4×12 Phillips Truss Head Screw is a metric machine screw with a wide, low-profile mushroom head and a Phillips cross recess. The large bearing area spreads clamping force across panels and thin components.",
    "applications": [
      "Sheet-metal and panel assemblies",
      "Plastic and electronic enclosures",
      "Brackets and mounting plates",
      "Appliances and light machinery",
      "General assembly work"
    ]
  },
  {
    "id": "e97",
    "sku": "PT-M4X16",
    "name": "M4 Phillips Truss Head Screw × 16 mm",
    "slug": "m4-phillips-truss-head-screw-16-mm",
    "category": "m4-fasteners",
    "shortDescription": "M4 Phillips Truss Head Screw × 16 mm · JIS B1111",
    "fullDescription": "M4 Phillips Truss Head Screw × 16 mm is a phillips head screw from the WELTOQ catalogue. Manufactured in Standard Material (STD) in grade A2 to standard JIS B1111, and a nominal size of M4 × 16 mm. Supplied in production quantities with exact technical data and a matching material/grade selection.",
    "material": "Standard Material (STD)",
    "grade": "A2",
    "finish": "Standard (as supplied)",
    "diameter": "M4",
    "length": "16 mm",
    "threadType": "Metric coarse",
    "threadPitch": "0.7 mm",
    "standard": "JIS B1111",
    "strength": "700 N/mm²",
    "propertyClass": "—",
    "fastenerType": "Phillips Head Screw",
    "remark": "Mushroom HEAD",
    "availableSizes": [
      "M4 × 16"
    ],
    "price": 6.7,
    "currency": "INR",
    "moq": 100,
    "stockStatus": "in-stock",
    "images": [
      "/products/catalog/truss-m4x16.jpg"
    ],
    "modelPath": null,
    "specs": [
      {
        "label": "Fastener type",
        "value": "Phillips Head Screw"
      },
      {
        "label": "Standard",
        "value": "JIS B1111"
      },
      {
        "label": "Thread diameter",
        "value": "M4 (4 mm)"
      },
      {
        "label": "Length",
        "value": "16 mm"
      },
      {
        "label": "Thread pitch",
        "value": "0.7 mm"
      },
      {
        "label": "Material",
        "value": "Standard Material (STD)"
      },
      {
        "label": "Grade",
        "value": "A2"
      },
      {
        "label": "Finish",
        "value": "Standard (as supplied)"
      },
      {
        "label": "Strength",
        "value": "700 N/mm²"
      },
      {
        "label": "Remark",
        "value": "Mushroom HEAD"
      }
    ],
    "related": [
      "e24",
      "e25",
      "e26"
    ],
    "seoTitle": "M4 Phillips Truss Head Screw × 16 mm | WELTOQ",
    "seoDescription": "M4 Phillips Truss Head Screw × 16 mm is a phillips head screw from the WELTOQ catalogue. Manufactured in Standard Material (STD) in grade A2 to s…",
    "keywords": [
      "M4",
      "m4 phillips truss head screw × 16 mm",
      "jis b1111",
      "Phillips Head Screw",
      "WELTOQ catalogue"
    ],
    "sample": false,
    "featured": false,
    "catalogPage": 28,
    "catalogIntro": "A Standard M4×16 Phillips Truss Head Screw is a metric machine screw with a wide, low-profile mushroom head and a Phillips cross recess. The large bearing area spreads clamping force across panels and thin components.",
    "applications": [
      "Sheet-metal and panel assemblies",
      "Plastic and electronic enclosures",
      "Brackets and mounting plates",
      "Appliances and light machinery",
      "General assembly work"
    ]
  },
  {
    "id": "e98",
    "sku": "PT-M4X20",
    "name": "M4 Phillips Truss Head Screw × 20 mm",
    "slug": "m4-phillips-truss-head-screw-20-mm",
    "category": "m4-fasteners",
    "shortDescription": "M4 Phillips Truss Head Screw × 20 mm · JIS B1111",
    "fullDescription": "M4 Phillips Truss Head Screw × 20 mm is a phillips head screw from the WELTOQ catalogue. Manufactured in Standard Material (STD) in grade A2 to standard JIS B1111, and a nominal size of M4 × 20 mm. Supplied in production quantities with exact technical data and a matching material/grade selection.",
    "material": "Standard Material (STD)",
    "grade": "A2",
    "finish": "Standard (as supplied)",
    "diameter": "M4",
    "length": "20 mm",
    "threadType": "Metric coarse",
    "threadPitch": "0.7 mm",
    "standard": "JIS B1111",
    "strength": "700 N/mm²",
    "propertyClass": "—",
    "fastenerType": "Phillips Head Screw",
    "remark": "Mushroom HEAD",
    "availableSizes": [
      "M4 × 20"
    ],
    "price": 7.3,
    "currency": "INR",
    "moq": 100,
    "stockStatus": "in-stock",
    "images": [
      "/products/catalog/truss-m4x20.jpg"
    ],
    "modelPath": null,
    "specs": [
      {
        "label": "Fastener type",
        "value": "Phillips Head Screw"
      },
      {
        "label": "Standard",
        "value": "JIS B1111"
      },
      {
        "label": "Thread diameter",
        "value": "M4 (4 mm)"
      },
      {
        "label": "Length",
        "value": "20 mm"
      },
      {
        "label": "Thread pitch",
        "value": "0.7 mm"
      },
      {
        "label": "Material",
        "value": "Standard Material (STD)"
      },
      {
        "label": "Grade",
        "value": "A2"
      },
      {
        "label": "Finish",
        "value": "Standard (as supplied)"
      },
      {
        "label": "Strength",
        "value": "700 N/mm²"
      },
      {
        "label": "Remark",
        "value": "Mushroom HEAD"
      }
    ],
    "related": [
      "e24",
      "e25",
      "e26"
    ],
    "seoTitle": "M4 Phillips Truss Head Screw × 20 mm | WELTOQ",
    "seoDescription": "M4 Phillips Truss Head Screw × 20 mm is a phillips head screw from the WELTOQ catalogue. Manufactured in Standard Material (STD) in grade A2 to s…",
    "keywords": [
      "M4",
      "m4 phillips truss head screw × 20 mm",
      "jis b1111",
      "Phillips Head Screw",
      "WELTOQ catalogue"
    ],
    "sample": false,
    "featured": false,
    "catalogPage": 29,
    "catalogIntro": "A Standard M4×20 Phillips Truss Head Screw is a metric machine screw with a wide, low-profile mushroom head and a Phillips cross recess. The large bearing area spreads clamping force across panels and thin components.",
    "applications": [
      "Sheet-metal and panel assemblies",
      "Plastic and electronic enclosures",
      "Brackets and mounting plates",
      "Appliances and light machinery",
      "General assembly work"
    ]
  },
  {
    "id": "e99",
    "sku": "PS-M4X10",
    "name": "M4 Phillips Slot Head Screw × 10 mm",
    "slug": "m4-phillips-slot-head-screw-10-mm",
    "category": "m4-fasteners",
    "shortDescription": "M4 Phillips Slot Head Screw × 10 mm · JIS B1111",
    "fullDescription": "M4 Phillips Slot Head Screw × 10 mm is a phillips head screw from the WELTOQ catalogue. Manufactured in Standard Material (STD) in grade A2 to standard JIS B1111, and a nominal size of M4 × 10 mm. Supplied in production quantities with exact technical data and a matching material/grade selection.",
    "material": "Standard Material (STD)",
    "grade": "A2",
    "finish": "Standard (as supplied)",
    "diameter": "M4",
    "length": "10 mm",
    "threadType": "Metric coarse",
    "threadPitch": "0.7 mm",
    "standard": "JIS B1111",
    "strength": "700 N/mm²",
    "propertyClass": "—",
    "fastenerType": "Phillips Head Screw",
    "remark": "Mushroom HEAD",
    "availableSizes": [
      "M4 × 10"
    ],
    "price": 5.8,
    "currency": "INR",
    "moq": 100,
    "stockStatus": "in-stock",
    "images": [
      "/products/catalog/slot-m4x10.jpg"
    ],
    "modelPath": null,
    "specs": [
      {
        "label": "Fastener type",
        "value": "Phillips Head Screw"
      },
      {
        "label": "Standard",
        "value": "JIS B1111"
      },
      {
        "label": "Thread diameter",
        "value": "M4 (4 mm)"
      },
      {
        "label": "Length",
        "value": "10 mm"
      },
      {
        "label": "Thread pitch",
        "value": "0.7 mm"
      },
      {
        "label": "Material",
        "value": "Standard Material (STD)"
      },
      {
        "label": "Grade",
        "value": "A2"
      },
      {
        "label": "Finish",
        "value": "Standard (as supplied)"
      },
      {
        "label": "Strength",
        "value": "700 N/mm²"
      },
      {
        "label": "Remark",
        "value": "Mushroom HEAD"
      }
    ],
    "related": [
      "e24",
      "e25",
      "e26"
    ],
    "seoTitle": "M4 Phillips Slot Head Screw × 10 mm | WELTOQ",
    "seoDescription": "M4 Phillips Slot Head Screw × 10 mm is a phillips head screw from the WELTOQ catalogue. Manufactured in Standard Material (STD) in grade A2 to st…",
    "keywords": [
      "M4",
      "m4 phillips slot head screw × 10 mm",
      "jis b1111",
      "Phillips Head Screw",
      "WELTOQ catalogue"
    ],
    "sample": false,
    "featured": false,
    "catalogPage": 30,
    "catalogIntro": "A Standard M4×10 Phillips Slot Head Screw is a metric machine screw with a wide, low-profile mushroom head and a single slotted drive. The broad head spreads clamping force across panels and thin components.",
    "applications": [
      "Sheet-metal and panel assemblies",
      "Plastic and electronic enclosures",
      "Brackets and mounting plates",
      "Appliances and light machinery",
      "General assembly work"
    ]
  },
  {
    "id": "e100",
    "sku": "PS-M4X12",
    "name": "M4 Phillips Slot Head Screw × 12 mm",
    "slug": "m4-phillips-slot-head-screw-12-mm",
    "category": "m4-fasteners",
    "shortDescription": "M4 Phillips Slot Head Screw × 12 mm · JIS B1111",
    "fullDescription": "M4 Phillips Slot Head Screw × 12 mm is a phillips head screw from the WELTOQ catalogue. Manufactured in Standard Material (STD) in grade A2 to standard JIS B1111, and a nominal size of M4 × 12 mm. Supplied in production quantities with exact technical data and a matching material/grade selection.",
    "material": "Standard Material (STD)",
    "grade": "A2",
    "finish": "Standard (as supplied)",
    "diameter": "M4",
    "length": "12 mm",
    "threadType": "Metric coarse",
    "threadPitch": "0.7 mm",
    "standard": "JIS B1111",
    "strength": "700 N/mm²",
    "propertyClass": "—",
    "fastenerType": "Phillips Head Screw",
    "remark": "Mushroom HEAD",
    "availableSizes": [
      "M4 × 12"
    ],
    "price": 6.1,
    "currency": "INR",
    "moq": 100,
    "stockStatus": "in-stock",
    "images": [
      "/products/catalog/slot-m4x12.jpg"
    ],
    "modelPath": null,
    "specs": [
      {
        "label": "Fastener type",
        "value": "Phillips Head Screw"
      },
      {
        "label": "Standard",
        "value": "JIS B1111"
      },
      {
        "label": "Thread diameter",
        "value": "M4 (4 mm)"
      },
      {
        "label": "Length",
        "value": "12 mm"
      },
      {
        "label": "Thread pitch",
        "value": "0.7 mm"
      },
      {
        "label": "Material",
        "value": "Standard Material (STD)"
      },
      {
        "label": "Grade",
        "value": "A2"
      },
      {
        "label": "Finish",
        "value": "Standard (as supplied)"
      },
      {
        "label": "Strength",
        "value": "700 N/mm²"
      },
      {
        "label": "Remark",
        "value": "Mushroom HEAD"
      }
    ],
    "related": [
      "e24",
      "e25",
      "e26"
    ],
    "seoTitle": "M4 Phillips Slot Head Screw × 12 mm | WELTOQ",
    "seoDescription": "M4 Phillips Slot Head Screw × 12 mm is a phillips head screw from the WELTOQ catalogue. Manufactured in Standard Material (STD) in grade A2 to st…",
    "keywords": [
      "M4",
      "m4 phillips slot head screw × 12 mm",
      "jis b1111",
      "Phillips Head Screw",
      "WELTOQ catalogue"
    ],
    "sample": false,
    "featured": false,
    "catalogPage": 31,
    "catalogIntro": "A Standard M4×12 Phillips Slot Head Screw is a metric machine screw with a wide, low-profile mushroom head and a single slotted drive. The broad head spreads clamping force across panels and thin components.",
    "applications": [
      "Sheet-metal and panel assemblies",
      "Plastic and electronic enclosures",
      "Brackets and mounting plates",
      "Appliances and light machinery",
      "General assembly work"
    ]
  },
  {
    "id": "e101",
    "sku": "PS-M4X16",
    "name": "M4 Phillips Slot Head Screw × 16 mm",
    "slug": "m4-phillips-slot-head-screw-16-mm",
    "category": "m4-fasteners",
    "shortDescription": "M4 Phillips Slot Head Screw × 16 mm · JIS B1111",
    "fullDescription": "M4 Phillips Slot Head Screw × 16 mm is a phillips head screw from the WELTOQ catalogue. Manufactured in Standard Material (STD) in grade A2 to standard JIS B1111, and a nominal size of M4 × 16 mm. Supplied in production quantities with exact technical data and a matching material/grade selection.",
    "material": "Standard Material (STD)",
    "grade": "A2",
    "finish": "Standard (as supplied)",
    "diameter": "M4",
    "length": "16 mm",
    "threadType": "Metric coarse",
    "threadPitch": "0.7 mm",
    "standard": "JIS B1111",
    "strength": "700 N/mm²",
    "propertyClass": "—",
    "fastenerType": "Phillips Head Screw",
    "remark": "Mushroom HEAD",
    "availableSizes": [
      "M4 × 16"
    ],
    "price": 6.7,
    "currency": "INR",
    "moq": 100,
    "stockStatus": "in-stock",
    "images": [
      "/products/catalog/slot-m4x16.jpg"
    ],
    "modelPath": null,
    "specs": [
      {
        "label": "Fastener type",
        "value": "Phillips Head Screw"
      },
      {
        "label": "Standard",
        "value": "JIS B1111"
      },
      {
        "label": "Thread diameter",
        "value": "M4 (4 mm)"
      },
      {
        "label": "Length",
        "value": "16 mm"
      },
      {
        "label": "Thread pitch",
        "value": "0.7 mm"
      },
      {
        "label": "Material",
        "value": "Standard Material (STD)"
      },
      {
        "label": "Grade",
        "value": "A2"
      },
      {
        "label": "Finish",
        "value": "Standard (as supplied)"
      },
      {
        "label": "Strength",
        "value": "700 N/mm²"
      },
      {
        "label": "Remark",
        "value": "Mushroom HEAD"
      }
    ],
    "related": [
      "e24",
      "e25",
      "e26"
    ],
    "seoTitle": "M4 Phillips Slot Head Screw × 16 mm | WELTOQ",
    "seoDescription": "M4 Phillips Slot Head Screw × 16 mm is a phillips head screw from the WELTOQ catalogue. Manufactured in Standard Material (STD) in grade A2 to st…",
    "keywords": [
      "M4",
      "m4 phillips slot head screw × 16 mm",
      "jis b1111",
      "Phillips Head Screw",
      "WELTOQ catalogue"
    ],
    "sample": false,
    "featured": false,
    "catalogPage": 32,
    "catalogIntro": "A Standard M4×16 Phillips Slot Head Screw is a metric machine screw with a wide, low-profile mushroom head and a single slotted drive. The broad head spreads clamping force across panels and thin components.",
    "applications": [
      "Sheet-metal and panel assemblies",
      "Plastic and electronic enclosures",
      "Brackets and mounting plates",
      "Appliances and light machinery",
      "General assembly work"
    ]
  },
  {
    "id": "e102",
    "sku": "PS-M4X20",
    "name": "M4 Phillips Slot Head Screw × 20 mm",
    "slug": "m4-phillips-slot-head-screw-20-mm",
    "category": "m4-fasteners",
    "shortDescription": "M4 Phillips Slot Head Screw × 20 mm · JIS B1111",
    "fullDescription": "M4 Phillips Slot Head Screw × 20 mm is a phillips head screw from the WELTOQ catalogue. Manufactured in Standard Material (STD) in grade A2 to standard JIS B1111, and a nominal size of M4 × 20 mm. Supplied in production quantities with exact technical data and a matching material/grade selection.",
    "material": "Standard Material (STD)",
    "grade": "A2",
    "finish": "Standard (as supplied)",
    "diameter": "M4",
    "length": "20 mm",
    "threadType": "Metric coarse",
    "threadPitch": "0.7 mm",
    "standard": "JIS B1111",
    "strength": "700 N/mm²",
    "propertyClass": "—",
    "fastenerType": "Phillips Head Screw",
    "remark": "Mushroom HEAD",
    "availableSizes": [
      "M4 × 20"
    ],
    "price": 7.3,
    "currency": "INR",
    "moq": 100,
    "stockStatus": "in-stock",
    "images": [
      "/products/catalog/slot-m4x20.jpg"
    ],
    "modelPath": null,
    "specs": [
      {
        "label": "Fastener type",
        "value": "Phillips Head Screw"
      },
      {
        "label": "Standard",
        "value": "JIS B1111"
      },
      {
        "label": "Thread diameter",
        "value": "M4 (4 mm)"
      },
      {
        "label": "Length",
        "value": "20 mm"
      },
      {
        "label": "Thread pitch",
        "value": "0.7 mm"
      },
      {
        "label": "Material",
        "value": "Standard Material (STD)"
      },
      {
        "label": "Grade",
        "value": "A2"
      },
      {
        "label": "Finish",
        "value": "Standard (as supplied)"
      },
      {
        "label": "Strength",
        "value": "700 N/mm²"
      },
      {
        "label": "Remark",
        "value": "Mushroom HEAD"
      }
    ],
    "related": [
      "e24",
      "e25",
      "e26"
    ],
    "seoTitle": "M4 Phillips Slot Head Screw × 20 mm | WELTOQ",
    "seoDescription": "M4 Phillips Slot Head Screw × 20 mm is a phillips head screw from the WELTOQ catalogue. Manufactured in Standard Material (STD) in grade A2 to st…",
    "keywords": [
      "M4",
      "m4 phillips slot head screw × 20 mm",
      "jis b1111",
      "Phillips Head Screw",
      "WELTOQ catalogue"
    ],
    "sample": false,
    "featured": false,
    "catalogPage": 33,
    "catalogIntro": "A Standard M4×20 Phillips Slot Head Screw is a metric machine screw with a wide, low-profile mushroom head and a single slotted drive. The broad head spreads clamping force across panels and thin components.",
    "applications": [
      "Sheet-metal and panel assemblies",
      "Plastic and electronic enclosures",
      "Brackets and mounting plates",
      "Appliances and light machinery",
      "General assembly work"
    ]
  },
  {
    "id": "e103",
    "sku": "LN-M4",
    "name": "M4 Left-Hand Thread Hex Nut",
    "slug": "m4-left-hand-thread-hex-nut",
    "category": "m4-fasteners",
    "shortDescription": "M4 Left-Hand Thread Hex Nut · DIN 934",
    "fullDescription": "M4 Left-Hand Thread Hex Nut is a left-hand thread hex nut from the WELTOQ catalogue. Manufactured in Standard Material (STD) in grade A4 to standard DIN 934. Supplied in production quantities with exact technical data and a matching material/grade selection.",
    "material": "Standard Material (STD)",
    "grade": "A4",
    "finish": "Standard (as supplied)",
    "diameter": "M4",
    "length": "—",
    "threadType": "Metric coarse",
    "threadPitch": "0.7 mm",
    "standard": "DIN 934",
    "strength": "—",
    "propertyClass": "—",
    "fastenerType": "Left-Hand Thread Hex Nut",
    "remark": "—",
    "availableSizes": [
      "M4"
    ],
    "price": 2.8,
    "currency": "INR",
    "moq": 100,
    "stockStatus": "in-stock",
    "images": [
      "/products/catalog/lhnut-m4.jpg"
    ],
    "modelPath": null,
    "specs": [
      {
        "label": "Fastener type",
        "value": "Left-Hand Thread Hex Nut"
      },
      {
        "label": "Standard",
        "value": "DIN 934"
      },
      {
        "label": "Thread diameter",
        "value": "M4 (4 mm)"
      },
      {
        "label": "Thread pitch",
        "value": "0.7 mm"
      },
      {
        "label": "Material",
        "value": "Standard Material (STD)"
      },
      {
        "label": "Grade",
        "value": "A4"
      },
      {
        "label": "Finish",
        "value": "Standard (as supplied)"
      }
    ],
    "related": [
      "e24",
      "e25",
      "e26"
    ],
    "seoTitle": "M4 Left-Hand Thread Hex Nut | WELTOQ",
    "seoDescription": "M4 Left-Hand Thread Hex Nut is a left-hand thread hex nut from the WELTOQ catalogue. Manufactured in Standard Material (STD) in grade A4 to stand…",
    "keywords": [
      "M4",
      "m4 left-hand thread hex nut",
      "din 934",
      "Left-Hand Thread Hex Nut",
      "WELTOQ catalogue"
    ],
    "sample": false,
    "featured": false,
    "catalogPage": 64,
    "catalogIntro": "A Standard M4 left-hand thread hex nut is a six-sided nut with a left-hand internal thread. It is used where normal rotation would loosen a conventional right-hand fastener, such as rotating shafts and adjusting linkages.",
    "applications": [
      "Rotating shafts and spindles",
      "Adjusting and tensioning linkages",
      "Directional locking assemblies",
      "Repair and replacement applications",
      "General mechanical assemblies"
    ]
  },
  {
    "id": "e104",
    "sku": "NY-M4",
    "name": "M4 Nyloc Lock Nut",
    "slug": "m4-nyloc-lock-nut",
    "category": "m4-fasteners",
    "shortDescription": "M4 Nyloc Lock Nut",
    "fullDescription": "M4 Nyloc Lock Nut is a nyloc lock nut from the WELTOQ catalogue. Manufactured in Standard Material (STD). Supplied in production quantities with exact technical data and a matching material/grade selection.",
    "material": "Standard Material (STD)",
    "grade": "Standard",
    "finish": "Standard (as supplied)",
    "diameter": "M4",
    "length": "—",
    "threadType": "Metric coarse",
    "threadPitch": "0.7 mm",
    "standard": "—",
    "strength": "—",
    "propertyClass": "—",
    "fastenerType": "Nyloc Lock Nut",
    "remark": "—",
    "availableSizes": [
      "M4"
    ],
    "price": 3.2,
    "currency": "INR",
    "moq": 100,
    "stockStatus": "in-stock",
    "images": [
      "/products/catalog/nyloc-m4.jpg"
    ],
    "modelPath": null,
    "specs": [
      {
        "label": "Fastener type",
        "value": "Nyloc Lock Nut"
      },
      {
        "label": "Thread diameter",
        "value": "M4 (4 mm)"
      },
      {
        "label": "Thread pitch",
        "value": "0.7 mm"
      },
      {
        "label": "Material",
        "value": "Standard Material (STD)"
      },
      {
        "label": "Grade",
        "value": "Standard"
      },
      {
        "label": "Finish",
        "value": "Standard (as supplied)"
      }
    ],
    "related": [
      "e24",
      "e25",
      "e26"
    ],
    "seoTitle": "M4 Nyloc Lock Nut | WELTOQ",
    "seoDescription": "M4 Nyloc Lock Nut is a nyloc lock nut from the WELTOQ catalogue. Manufactured in Standard Material (STD). Supplied in production quantities with…",
    "keywords": [
      "M4",
      "m4 nyloc lock nut",
      "Nyloc Lock Nut",
      "WELTOQ catalogue"
    ],
    "sample": false,
    "featured": false,
    "catalogPage": 65,
    "catalogIntro": "A Standard M4 Nyloc lock nut is a hex nut with a nylon collar in its upper section. The nylon grips the screw thread and creates friction that resists loosening under vibration, without the need for a separate washer.",
    "applications": [
      "Vibration-prone assemblies",
      "Automotive and machinery",
      "Rotating and moving components",
      "Outdoor and wet environments",
      "Serviceable bolted joints"
    ]
  },
  {
    "id": "e105",
    "sku": "FA-M4",
    "name": "M4 Floating Anchor Nut",
    "slug": "m4-floating-anchor-nut",
    "category": "m4-fasteners",
    "shortDescription": "M4 Floating Anchor Nut",
    "fullDescription": "M4 Floating Anchor Nut is a floating anchor nut from the WELTOQ catalogue. Manufactured in Standard Material (STD). Supplied in production quantities with exact technical data and a matching material/grade selection.",
    "material": "Standard Material (STD)",
    "grade": "Standard",
    "finish": "Standard (as supplied)",
    "diameter": "M4",
    "length": "—",
    "threadType": "Metric coarse",
    "threadPitch": "0.7 mm",
    "standard": "—",
    "strength": "—",
    "propertyClass": "—",
    "fastenerType": "Floating Anchor Nut",
    "remark": "—",
    "availableSizes": [
      "M4"
    ],
    "price": 4.0,
    "currency": "INR",
    "moq": 100,
    "stockStatus": "in-stock",
    "images": [
      "/products/catalog/floating-m4.jpg"
    ],
    "modelPath": null,
    "specs": [
      {
        "label": "Fastener type",
        "value": "Floating Anchor Nut"
      },
      {
        "label": "Thread diameter",
        "value": "M4 (4 mm)"
      },
      {
        "label": "Thread pitch",
        "value": "0.7 mm"
      },
      {
        "label": "Material",
        "value": "Standard Material (STD)"
      },
      {
        "label": "Grade",
        "value": "Standard"
      },
      {
        "label": "Finish",
        "value": "Standard (as supplied)"
      }
    ],
    "related": [
      "e24",
      "e25",
      "e26"
    ],
    "seoTitle": "M4 Floating Anchor Nut | WELTOQ",
    "seoDescription": "M4 Floating Anchor Nut is a floating anchor nut from the WELTOQ catalogue. Manufactured in Standard Material (STD). Supplied in production quanti…",
    "keywords": [
      "M4",
      "m4 floating anchor nut",
      "Floating Anchor Nut",
      "WELTOQ catalogue"
    ],
    "sample": false,
    "featured": false,
    "catalogPage": 66,
    "catalogIntro": "A Standard M4 floating anchor nut is a two-lug nut plate with a self-aligning nut element that moves within its retainer. It compensates for hole misalignment and speeds up panel assembly.",
    "applications": [
      "Aircraft and airframe panels",
      "Access doors and covers",
      "Thin-sheet and composite structures",
      "Equipment enclosures",
      "Repeatedly serviced assemblies"
    ]
  },
  {
    "id": "e106",
    "sku": "FX-M4",
    "name": "M4 Fixed Anchor Nut",
    "slug": "m4-fixed-anchor-nut",
    "category": "m4-fasteners",
    "shortDescription": "M4 Fixed Anchor Nut",
    "fullDescription": "M4 Fixed Anchor Nut is a fixed anchor nut from the WELTOQ catalogue. Manufactured in Standard Material (STD). Supplied in production quantities with exact technical data and a matching material/grade selection.",
    "material": "Standard Material (STD)",
    "grade": "Standard",
    "finish": "Standard (as supplied)",
    "diameter": "M4",
    "length": "—",
    "threadType": "Metric coarse",
    "threadPitch": "0.7 mm",
    "standard": "—",
    "strength": "—",
    "propertyClass": "—",
    "fastenerType": "Fixed Anchor Nut",
    "remark": "—",
    "availableSizes": [
      "M4"
    ],
    "price": 3.5,
    "currency": "INR",
    "moq": 100,
    "stockStatus": "in-stock",
    "images": [
      "/products/catalog/fixed-m4.jpg"
    ],
    "modelPath": null,
    "specs": [
      {
        "label": "Fastener type",
        "value": "Fixed Anchor Nut"
      },
      {
        "label": "Thread diameter",
        "value": "M4 (4 mm)"
      },
      {
        "label": "Thread pitch",
        "value": "0.7 mm"
      },
      {
        "label": "Material",
        "value": "Standard Material (STD)"
      },
      {
        "label": "Grade",
        "value": "Standard"
      },
      {
        "label": "Finish",
        "value": "Standard (as supplied)"
      }
    ],
    "related": [
      "e24",
      "e25",
      "e26"
    ],
    "seoTitle": "M4 Fixed Anchor Nut | WELTOQ",
    "seoDescription": "M4 Fixed Anchor Nut is a fixed anchor nut from the WELTOQ catalogue. Manufactured in Standard Material (STD). Supplied in production quantities w…",
    "keywords": [
      "M4",
      "m4 fixed anchor nut",
      "Fixed Anchor Nut",
      "WELTOQ catalogue"
    ],
    "sample": false,
    "featured": false,
    "catalogPage": 67,
    "catalogIntro": "A Standard M4 fixed anchor nut is a two-lug nut plate with a fixed, self-locking nut element. It provides a permanent, high-strength threaded anchor in thin panels and structures.",
    "applications": [
      "Aircraft and airframe panels",
      "Access doors and covers",
      "Thin-sheet and composite structures",
      "Equipment enclosures",
      "Repeatedly serviced assemblies"
    ]
  },
  {
    "id": "e107",
    "sku": "W-M4",
    "name": "M4 Plain Washer",
    "slug": "m4-plain-washer",
    "category": "m4-fasteners",
    "shortDescription": "M4 Plain Washer · DIN 125",
    "fullDescription": "M4 Plain Washer is a plain washer from the WELTOQ catalogue. Manufactured in Standard Material (STD) in grade A4 to standard DIN 125. Supplied in production quantities with exact technical data and a matching material/grade selection.",
    "material": "Standard Material (STD)",
    "grade": "A4",
    "finish": "Standard (as supplied)",
    "diameter": "M4",
    "length": "—",
    "threadType": "—",
    "threadPitch": "—",
    "standard": "DIN 125",
    "strength": "—",
    "propertyClass": "—",
    "fastenerType": "Plain Washer",
    "remark": "—",
    "availableSizes": [
      "M4"
    ],
    "price": 1.3,
    "currency": "INR",
    "moq": 100,
    "stockStatus": "in-stock",
    "images": [
      "/products/catalog/washer-m4.jpg"
    ],
    "modelPath": null,
    "specs": [
      {
        "label": "Fastener type",
        "value": "Plain Washer"
      },
      {
        "label": "Standard",
        "value": "DIN 125"
      },
      {
        "label": "Thread diameter",
        "value": "M4 (4 mm)"
      },
      {
        "label": "Material",
        "value": "Standard Material (STD)"
      },
      {
        "label": "Grade",
        "value": "A4"
      },
      {
        "label": "Finish",
        "value": "Standard (as supplied)"
      }
    ],
    "related": [
      "e24",
      "e25",
      "e26"
    ],
    "seoTitle": "M4 Plain Washer | WELTOQ",
    "seoDescription": "M4 Plain Washer is a plain washer from the WELTOQ catalogue. Manufactured in Standard Material (STD) in grade A4 to standard DIN 125. Supplied in…",
    "keywords": [
      "M4",
      "m4 plain washer",
      "din 125",
      "Plain Washer",
      "WELTOQ catalogue"
    ],
    "sample": false,
    "featured": false,
    "catalogPage": 68,
    "catalogIntro": "A Standard M4 plain washer is a flat, circular metal disc with a central hole, used under a nut or bolt head to spread the clamping load and protect the mating surface. It conforms to DIN 125 and is manufactured from A4 stainless steel.",
    "applications": [
      "Distributing bolt and nut load",
      "Protecting soft or painted surfaces",
      "Electrical and electronic assemblies",
      "Robotics and precision mechanisms",
      "General mechanical assemblies"
    ]
  },
  {
    "id": "e108",
    "sku": "TR-M4",
    "name": "M4 Threaded Rivet",
    "slug": "m4-threaded-rivet",
    "category": "m4-fasteners",
    "shortDescription": "M4 Threaded Rivet · DIN 125",
    "fullDescription": "M4 Threaded Rivet is a threaded rivet from the WELTOQ catalogue. Manufactured in Standard Material (STD) in grade A4 to standard DIN 125. Supplied in production quantities with exact technical data and a matching material/grade selection.",
    "material": "Standard Material (STD)",
    "grade": "A4",
    "finish": "Standard (as supplied)",
    "diameter": "M4",
    "length": "—",
    "threadType": "Metric coarse",
    "threadPitch": "0.7 mm",
    "standard": "DIN 125",
    "strength": "—",
    "propertyClass": "—",
    "fastenerType": "Threaded Rivet",
    "remark": "—",
    "availableSizes": [
      "M4"
    ],
    "price": 2.5,
    "currency": "INR",
    "moq": 100,
    "stockStatus": "in-stock",
    "images": [
      "/products/catalog/rivet-m4.jpg"
    ],
    "modelPath": null,
    "specs": [
      {
        "label": "Fastener type",
        "value": "Threaded Rivet"
      },
      {
        "label": "Standard",
        "value": "DIN 125"
      },
      {
        "label": "Thread diameter",
        "value": "M4 (4 mm)"
      },
      {
        "label": "Thread pitch",
        "value": "0.7 mm"
      },
      {
        "label": "Material",
        "value": "Standard Material (STD)"
      },
      {
        "label": "Grade",
        "value": "A4"
      },
      {
        "label": "Finish",
        "value": "Standard (as supplied)"
      }
    ],
    "related": [
      "e24",
      "e25",
      "e26"
    ],
    "seoTitle": "M4 Threaded Rivet | WELTOQ",
    "seoDescription": "M4 Threaded Rivet is a threaded rivet from the WELTOQ catalogue. Manufactured in Standard Material (STD) in grade A4 to standard DIN 125. Supplie…",
    "keywords": [
      "M4",
      "m4 threaded rivet",
      "din 125",
      "Threaded Rivet",
      "WELTOQ catalogue"
    ],
    "sample": false,
    "featured": false,
    "catalogPage": 69,
    "catalogIntro": "A Standard M4 threaded rivet is a blind-installed threaded insert that provides strong, reusable metal threads in thin sheet material. It is set from one side with a rivet nut tool, leaving a flush or low-profile finish.",
    "applications": [
      "Thin sheet-metal assemblies",
      "Enclosures and covers",
      "Automotive and appliance panels",
      "Modular frames and profiles",
      "Serviceable bolted joints"
    ]
  },
  {
    "id": "e109",
    "sku": "LN-M6",
    "name": "M6 Left-Hand Thread Hex Nut",
    "slug": "m6-left-hand-thread-hex-nut",
    "category": "m6-fasteners",
    "shortDescription": "M6 Left-Hand Thread Hex Nut · DIN 934",
    "fullDescription": "M6 Left-Hand Thread Hex Nut is a left-hand thread hex nut from the WELTOQ catalogue. Manufactured in Standard Material (STD) in grade A4 to standard DIN 934. Supplied in production quantities with exact technical data and a matching material/grade selection.",
    "material": "Standard Material (STD)",
    "grade": "A4",
    "finish": "Standard (as supplied)",
    "diameter": "M6",
    "length": "—",
    "threadType": "Metric coarse",
    "threadPitch": "1.0 mm",
    "standard": "DIN 934",
    "strength": "—",
    "propertyClass": "—",
    "fastenerType": "Left-Hand Thread Hex Nut",
    "remark": "—",
    "availableSizes": [
      "M6"
    ],
    "price": 4.4,
    "currency": "INR",
    "moq": 100,
    "stockStatus": "in-stock",
    "images": [
      "/products/catalog/lhnut-m6.jpg"
    ],
    "modelPath": null,
    "specs": [
      {
        "label": "Fastener type",
        "value": "Left-Hand Thread Hex Nut"
      },
      {
        "label": "Standard",
        "value": "DIN 934"
      },
      {
        "label": "Thread diameter",
        "value": "M6 (6 mm)"
      },
      {
        "label": "Thread pitch",
        "value": "1.0 mm"
      },
      {
        "label": "Material",
        "value": "Standard Material (STD)"
      },
      {
        "label": "Grade",
        "value": "A4"
      },
      {
        "label": "Finish",
        "value": "Standard (as supplied)"
      }
    ],
    "related": [
      "e46",
      "e47",
      "e48"
    ],
    "seoTitle": "M6 Left-Hand Thread Hex Nut | WELTOQ",
    "seoDescription": "M6 Left-Hand Thread Hex Nut is a left-hand thread hex nut from the WELTOQ catalogue. Manufactured in Standard Material (STD) in grade A4 to stand…",
    "keywords": [
      "M6",
      "m6 left-hand thread hex nut",
      "din 934",
      "Left-Hand Thread Hex Nut",
      "WELTOQ catalogue"
    ],
    "sample": false,
    "featured": false,
    "catalogPage": 71,
    "catalogIntro": "A Standard M6 left-hand thread hex nut is a six-sided nut with a left-hand internal thread. It is used where normal rotation would loosen a conventional right-hand fastener, such as rotating shafts and adjusting linkages.",
    "applications": [
      "Rotating shafts and spindles",
      "Adjusting and tensioning linkages",
      "Directional locking assemblies",
      "Repair and replacement applications",
      "General mechanical assemblies"
    ]
  },
  {
    "id": "e110",
    "sku": "NY-M6",
    "name": "M6 Nyloc Lock Nut",
    "slug": "m6-nyloc-lock-nut",
    "category": "m6-fasteners",
    "shortDescription": "M6 Nyloc Lock Nut",
    "fullDescription": "M6 Nyloc Lock Nut is a nyloc lock nut from the WELTOQ catalogue. Manufactured in Standard Material (STD). Supplied in production quantities with exact technical data and a matching material/grade selection.",
    "material": "Standard Material (STD)",
    "grade": "Standard",
    "finish": "Standard (as supplied)",
    "diameter": "M6",
    "length": "—",
    "threadType": "Metric coarse",
    "threadPitch": "1.0 mm",
    "standard": "—",
    "strength": "—",
    "propertyClass": "—",
    "fastenerType": "Nyloc Lock Nut",
    "remark": "—",
    "availableSizes": [
      "M6"
    ],
    "price": 5.1,
    "currency": "INR",
    "moq": 100,
    "stockStatus": "in-stock",
    "images": [
      "/products/catalog/nyloc-m6.jpg"
    ],
    "modelPath": null,
    "specs": [
      {
        "label": "Fastener type",
        "value": "Nyloc Lock Nut"
      },
      {
        "label": "Thread diameter",
        "value": "M6 (6 mm)"
      },
      {
        "label": "Thread pitch",
        "value": "1.0 mm"
      },
      {
        "label": "Material",
        "value": "Standard Material (STD)"
      },
      {
        "label": "Grade",
        "value": "Standard"
      },
      {
        "label": "Finish",
        "value": "Standard (as supplied)"
      }
    ],
    "related": [
      "e46",
      "e47",
      "e48"
    ],
    "seoTitle": "M6 Nyloc Lock Nut | WELTOQ",
    "seoDescription": "M6 Nyloc Lock Nut is a nyloc lock nut from the WELTOQ catalogue. Manufactured in Standard Material (STD). Supplied in production quantities with…",
    "keywords": [
      "M6",
      "m6 nyloc lock nut",
      "Nyloc Lock Nut",
      "WELTOQ catalogue"
    ],
    "sample": false,
    "featured": false,
    "catalogPage": 72,
    "catalogIntro": "A Standard M6 Nyloc lock nut is a hex nut with a nylon collar in its upper section. The nylon grips the screw thread and creates friction that resists loosening under vibration, without the need for a separate washer.",
    "applications": [
      "Vibration-prone assemblies",
      "Automotive and machinery",
      "Rotating and moving components",
      "Outdoor and wet environments",
      "Serviceable bolted joints"
    ]
  },
  {
    "id": "e111",
    "sku": "FA-M6",
    "name": "M6 Floating Anchor Nut",
    "slug": "m6-floating-anchor-nut",
    "category": "m6-fasteners",
    "shortDescription": "M6 Floating Anchor Nut",
    "fullDescription": "M6 Floating Anchor Nut is a floating anchor nut from the WELTOQ catalogue. Manufactured in Standard Material (STD). Supplied in production quantities with exact technical data and a matching material/grade selection.",
    "material": "Standard Material (STD)",
    "grade": "Standard",
    "finish": "Standard (as supplied)",
    "diameter": "M6",
    "length": "—",
    "threadType": "Metric coarse",
    "threadPitch": "1.0 mm",
    "standard": "—",
    "strength": "—",
    "propertyClass": "—",
    "fastenerType": "Floating Anchor Nut",
    "remark": "—",
    "availableSizes": [
      "M6"
    ],
    "price": 6.3,
    "currency": "INR",
    "moq": 100,
    "stockStatus": "in-stock",
    "images": [
      "/products/catalog/floating-m6.jpg"
    ],
    "modelPath": null,
    "specs": [
      {
        "label": "Fastener type",
        "value": "Floating Anchor Nut"
      },
      {
        "label": "Thread diameter",
        "value": "M6 (6 mm)"
      },
      {
        "label": "Thread pitch",
        "value": "1.0 mm"
      },
      {
        "label": "Material",
        "value": "Standard Material (STD)"
      },
      {
        "label": "Grade",
        "value": "Standard"
      },
      {
        "label": "Finish",
        "value": "Standard (as supplied)"
      }
    ],
    "related": [
      "e46",
      "e47",
      "e48"
    ],
    "seoTitle": "M6 Floating Anchor Nut | WELTOQ",
    "seoDescription": "M6 Floating Anchor Nut is a floating anchor nut from the WELTOQ catalogue. Manufactured in Standard Material (STD). Supplied in production quanti…",
    "keywords": [
      "M6",
      "m6 floating anchor nut",
      "Floating Anchor Nut",
      "WELTOQ catalogue"
    ],
    "sample": false,
    "featured": false,
    "catalogPage": 73,
    "catalogIntro": "A Standard M6 floating anchor nut is a two-lug nut plate with a self-aligning nut element that moves within its retainer. It compensates for hole misalignment and speeds up panel assembly.",
    "applications": [
      "Aircraft and airframe panels",
      "Access doors and covers",
      "Thin-sheet and composite structures",
      "Equipment enclosures",
      "Repeatedly serviced assemblies"
    ]
  },
  {
    "id": "e112",
    "sku": "FX-M6",
    "name": "M6 Fixed Anchor Nut",
    "slug": "m6-fixed-anchor-nut",
    "category": "m6-fasteners",
    "shortDescription": "M6 Fixed Anchor Nut",
    "fullDescription": "M6 Fixed Anchor Nut is a fixed anchor nut from the WELTOQ catalogue. Manufactured in Standard Material (STD). Supplied in production quantities with exact technical data and a matching material/grade selection.",
    "material": "Standard Material (STD)",
    "grade": "Standard",
    "finish": "Standard (as supplied)",
    "diameter": "M6",
    "length": "—",
    "threadType": "Metric coarse",
    "threadPitch": "1.0 mm",
    "standard": "—",
    "strength": "—",
    "propertyClass": "—",
    "fastenerType": "Fixed Anchor Nut",
    "remark": "—",
    "availableSizes": [
      "M6"
    ],
    "price": 5.6,
    "currency": "INR",
    "moq": 100,
    "stockStatus": "in-stock",
    "images": [
      "/products/catalog/fixed-m6.jpg"
    ],
    "modelPath": null,
    "specs": [
      {
        "label": "Fastener type",
        "value": "Fixed Anchor Nut"
      },
      {
        "label": "Thread diameter",
        "value": "M6 (6 mm)"
      },
      {
        "label": "Thread pitch",
        "value": "1.0 mm"
      },
      {
        "label": "Material",
        "value": "Standard Material (STD)"
      },
      {
        "label": "Grade",
        "value": "Standard"
      },
      {
        "label": "Finish",
        "value": "Standard (as supplied)"
      }
    ],
    "related": [
      "e46",
      "e47",
      "e48"
    ],
    "seoTitle": "M6 Fixed Anchor Nut | WELTOQ",
    "seoDescription": "M6 Fixed Anchor Nut is a fixed anchor nut from the WELTOQ catalogue. Manufactured in Standard Material (STD). Supplied in production quantities w…",
    "keywords": [
      "M6",
      "m6 fixed anchor nut",
      "Fixed Anchor Nut",
      "WELTOQ catalogue"
    ],
    "sample": false,
    "featured": false,
    "catalogPage": 74,
    "catalogIntro": "A Standard M6 fixed anchor nut is a two-lug nut plate with a fixed, self-locking nut element. It provides a permanent, high-strength threaded anchor in thin panels and structures.",
    "applications": [
      "Aircraft and airframe panels",
      "Access doors and covers",
      "Thin-sheet and composite structures",
      "Equipment enclosures",
      "Repeatedly serviced assemblies"
    ]
  },
  {
    "id": "e113",
    "sku": "W-M6",
    "name": "M6 Plain Washer",
    "slug": "m6-plain-washer",
    "category": "m6-fasteners",
    "shortDescription": "M6 Plain Washer · DIN 125",
    "fullDescription": "M6 Plain Washer is a plain washer from the WELTOQ catalogue. Manufactured in Standard Material (STD) in grade A4 to standard DIN 125. Supplied in production quantities with exact technical data and a matching material/grade selection.",
    "material": "Standard Material (STD)",
    "grade": "A4",
    "finish": "Standard (as supplied)",
    "diameter": "M6",
    "length": "—",
    "threadType": "—",
    "threadPitch": "—",
    "standard": "DIN 125",
    "strength": "—",
    "propertyClass": "—",
    "fastenerType": "Plain Washer",
    "remark": "—",
    "availableSizes": [
      "M6"
    ],
    "price": 2.1,
    "currency": "INR",
    "moq": 100,
    "stockStatus": "in-stock",
    "images": [
      "/products/catalog/washer-m6.jpg"
    ],
    "modelPath": null,
    "specs": [
      {
        "label": "Fastener type",
        "value": "Plain Washer"
      },
      {
        "label": "Standard",
        "value": "DIN 125"
      },
      {
        "label": "Thread diameter",
        "value": "M6 (6 mm)"
      },
      {
        "label": "Material",
        "value": "Standard Material (STD)"
      },
      {
        "label": "Grade",
        "value": "A4"
      },
      {
        "label": "Finish",
        "value": "Standard (as supplied)"
      }
    ],
    "related": [
      "e46",
      "e47",
      "e48"
    ],
    "seoTitle": "M6 Plain Washer | WELTOQ",
    "seoDescription": "M6 Plain Washer is a plain washer from the WELTOQ catalogue. Manufactured in Standard Material (STD) in grade A4 to standard DIN 125. Supplied in…",
    "keywords": [
      "M6",
      "m6 plain washer",
      "din 125",
      "Plain Washer",
      "WELTOQ catalogue"
    ],
    "sample": false,
    "featured": false,
    "catalogPage": 75,
    "catalogIntro": "A Standard M6 plain washer is a flat, circular metal disc with a central hole, used under a nut or bolt head to spread the clamping load and protect the mating surface. It conforms to DIN 125 and is manufactured from A4 stainless steel.",
    "applications": [
      "Distributing bolt and nut load",
      "Protecting soft or painted surfaces",
      "Electrical and electronic assemblies",
      "Robotics and precision mechanisms",
      "General mechanical assemblies"
    ]
  },
  {
    "id": "e114",
    "sku": "TR-M6",
    "name": "M6 Threaded Rivet",
    "slug": "m6-threaded-rivet",
    "category": "m6-fasteners",
    "shortDescription": "M6 Threaded Rivet · DIN 125",
    "fullDescription": "M6 Threaded Rivet is a threaded rivet from the WELTOQ catalogue. Manufactured in Standard Material (STD) in grade A4 to standard DIN 125. Supplied in production quantities with exact technical data and a matching material/grade selection.",
    "material": "Standard Material (STD)",
    "grade": "A4",
    "finish": "Standard (as supplied)",
    "diameter": "M6",
    "length": "—",
    "threadType": "Metric coarse",
    "threadPitch": "1.0 mm",
    "standard": "DIN 125",
    "strength": "—",
    "propertyClass": "—",
    "fastenerType": "Threaded Rivet",
    "remark": "—",
    "availableSizes": [
      "M6"
    ],
    "price": 4.0,
    "currency": "INR",
    "moq": 100,
    "stockStatus": "in-stock",
    "images": [
      "/products/catalog/rivet-m6.jpg"
    ],
    "modelPath": null,
    "specs": [
      {
        "label": "Fastener type",
        "value": "Threaded Rivet"
      },
      {
        "label": "Standard",
        "value": "DIN 125"
      },
      {
        "label": "Thread diameter",
        "value": "M6 (6 mm)"
      },
      {
        "label": "Thread pitch",
        "value": "1.0 mm"
      },
      {
        "label": "Material",
        "value": "Standard Material (STD)"
      },
      {
        "label": "Grade",
        "value": "A4"
      },
      {
        "label": "Finish",
        "value": "Standard (as supplied)"
      }
    ],
    "related": [
      "e46",
      "e47",
      "e48"
    ],
    "seoTitle": "M6 Threaded Rivet | WELTOQ",
    "seoDescription": "M6 Threaded Rivet is a threaded rivet from the WELTOQ catalogue. Manufactured in Standard Material (STD) in grade A4 to standard DIN 125. Supplie…",
    "keywords": [
      "M6",
      "m6 threaded rivet",
      "din 125",
      "Threaded Rivet",
      "WELTOQ catalogue"
    ],
    "sample": false,
    "featured": false,
    "catalogPage": 76,
    "catalogIntro": "A Standard M6 threaded rivet is a blind-installed threaded insert that provides strong, reusable metal threads in thin sheet material. It is set from one side with a rivet nut tool, leaving a flush or low-profile finish.",
    "applications": [
      "Thin sheet-metal assemblies",
      "Enclosures and covers",
      "Automotive and appliance panels",
      "Modular frames and profiles",
      "Serviceable bolted joints"
    ]
  },
  {
    "id": "e115",
    "sku": "CSK-M6X10",
    "name": "M6 CSK Screw × 10 mm",
    "slug": "m6-csk-screw-10-mm",
    "category": "m6-fasteners",
    "shortDescription": "M6 CSK Screw × 10 mm · LN 9136",
    "fullDescription": "M6 CSK Screw × 10 mm is a countersunk head screw from the WELTOQ catalogue. Manufactured in Standard Material (STD) in grade AISI 302 to standard LN 9136, and a nominal size of M6 × 10 mm. Supplied in production quantities with exact technical data and a matching material/grade selection.",
    "material": "Standard Material (STD)",
    "grade": "AISI 302",
    "finish": "Standard (as supplied)",
    "diameter": "M6",
    "length": "10 mm",
    "threadType": "Metric coarse",
    "threadPitch": "1.0 mm",
    "standard": "LN 9136",
    "strength": "700 N/mm²",
    "propertyClass": "—",
    "fastenerType": "Countersunk Head Screw",
    "remark": "Part 8I0618",
    "availableSizes": [
      "M6 × 10"
    ],
    "price": 11.5,
    "currency": "INR",
    "moq": 100,
    "stockStatus": "in-stock",
    "images": [
      "/products/catalog/csk-m6x10.jpg"
    ],
    "modelPath": null,
    "specs": [
      {
        "label": "Fastener type",
        "value": "Countersunk Head Screw"
      },
      {
        "label": "Standard",
        "value": "LN 9136"
      },
      {
        "label": "Thread diameter",
        "value": "M6 (6 mm)"
      },
      {
        "label": "Length",
        "value": "10 mm"
      },
      {
        "label": "Thread pitch",
        "value": "1.0 mm"
      },
      {
        "label": "Material",
        "value": "Standard Material (STD)"
      },
      {
        "label": "Grade",
        "value": "AISI 302"
      },
      {
        "label": "Finish",
        "value": "Standard (as supplied)"
      },
      {
        "label": "Strength",
        "value": "700 N/mm²"
      },
      {
        "label": "Part code",
        "value": "8I0618"
      }
    ],
    "related": [
      "e46",
      "e47",
      "e48"
    ],
    "seoTitle": "M6 CSK Screw × 10 mm | WELTOQ",
    "seoDescription": "M6 CSK Screw × 10 mm is a countersunk head screw from the WELTOQ catalogue. Manufactured in Standard Material (STD) in grade AISI 302 to standard…",
    "keywords": [
      "M6",
      "m6 csk screw × 10 mm",
      "ln 9136",
      "Countersunk Head Screw",
      "WELTOQ catalogue"
    ],
    "sample": false,
    "featured": false,
    "catalogPage": 41,
    "catalogIntro": "A Standard M6×10 CSK screw is a metric fastener with a 100° countersunk head and an internal hex drive. The conical head seats flush with the surface, leaving a smooth, snag-free finish.",
    "applications": [
      "Flush panel and cover assemblies",
      "Aerospace and transport interiors",
      "Machine guards and cladding",
      "Electronic equipment housings",
      "Precision mechanical assemblies"
    ]
  },
  {
    "id": "e116",
    "sku": "CSK-M6X12",
    "name": "M6 CSK Screw × 12 mm",
    "slug": "m6-csk-screw-12-mm",
    "category": "m6-fasteners",
    "shortDescription": "M6 CSK Screw × 12 mm · LN 9135",
    "fullDescription": "M6 CSK Screw × 12 mm is a countersunk head screw from the WELTOQ catalogue. Manufactured in Standard Material (STD) in grade AISI 302 to standard LN 9135, and a nominal size of M6 × 12 mm. Supplied in production quantities with exact technical data and a matching material/grade selection.",
    "material": "Standard Material (STD)",
    "grade": "AISI 302",
    "finish": "Standard (as supplied)",
    "diameter": "M6",
    "length": "12 mm",
    "threadType": "Metric coarse",
    "threadPitch": "1.0 mm",
    "standard": "LN 9135",
    "strength": "700 N/mm²",
    "propertyClass": "—",
    "fastenerType": "Countersunk Head Screw",
    "remark": "Part 8I0617",
    "availableSizes": [
      "M6 × 12"
    ],
    "price": 11.8,
    "currency": "INR",
    "moq": 100,
    "stockStatus": "in-stock",
    "images": [
      "/products/catalog/csk-m6x12.jpg"
    ],
    "modelPath": null,
    "specs": [
      {
        "label": "Fastener type",
        "value": "Countersunk Head Screw"
      },
      {
        "label": "Standard",
        "value": "LN 9135"
      },
      {
        "label": "Thread diameter",
        "value": "M6 (6 mm)"
      },
      {
        "label": "Length",
        "value": "12 mm"
      },
      {
        "label": "Thread pitch",
        "value": "1.0 mm"
      },
      {
        "label": "Material",
        "value": "Standard Material (STD)"
      },
      {
        "label": "Grade",
        "value": "AISI 302"
      },
      {
        "label": "Finish",
        "value": "Standard (as supplied)"
      },
      {
        "label": "Strength",
        "value": "700 N/mm²"
      },
      {
        "label": "Part code",
        "value": "8I0617"
      }
    ],
    "related": [
      "e46",
      "e47",
      "e48"
    ],
    "seoTitle": "M6 CSK Screw × 12 mm | WELTOQ",
    "seoDescription": "M6 CSK Screw × 12 mm is a countersunk head screw from the WELTOQ catalogue. Manufactured in Standard Material (STD) in grade AISI 302 to standard…",
    "keywords": [
      "M6",
      "m6 csk screw × 12 mm",
      "ln 9135",
      "Countersunk Head Screw",
      "WELTOQ catalogue"
    ],
    "sample": false,
    "featured": false,
    "catalogPage": 42,
    "catalogIntro": "A Standard M6×12 CSK screw is a metric fastener with a 100° countersunk head and an internal hex drive. The conical head seats flush with the surface, leaving a smooth, snag-free finish.",
    "applications": [
      "Flush panel and cover assemblies",
      "Aerospace and transport interiors",
      "Machine guards and cladding",
      "Electronic equipment housings",
      "Precision mechanical assemblies"
    ]
  },
  {
    "id": "e117",
    "sku": "CSK-M6X15",
    "name": "M6 CSK Screw × 15 mm",
    "slug": "m6-csk-screw-15-mm",
    "category": "m6-fasteners",
    "shortDescription": "M6 CSK Screw × 15 mm · LN 9136",
    "fullDescription": "M6 CSK Screw × 15 mm is a countersunk head screw from the WELTOQ catalogue. Manufactured in Standard Material (STD) in grade AISI 302 to standard LN 9136, and a nominal size of M6 × 15 mm. Supplied in production quantities with exact technical data and a matching material/grade selection.",
    "material": "Standard Material (STD)",
    "grade": "AISI 302",
    "finish": "Standard (as supplied)",
    "diameter": "M6",
    "length": "15 mm",
    "threadType": "Metric coarse",
    "threadPitch": "1.0 mm",
    "standard": "LN 9136",
    "strength": "700 N/mm²",
    "propertyClass": "—",
    "fastenerType": "Countersunk Head Screw",
    "remark": "Part 8I0618",
    "availableSizes": [
      "M6 × 15"
    ],
    "price": 12.4,
    "currency": "INR",
    "moq": 100,
    "stockStatus": "in-stock",
    "images": [
      "/products/catalog/csk-m6x15.jpg"
    ],
    "modelPath": null,
    "specs": [
      {
        "label": "Fastener type",
        "value": "Countersunk Head Screw"
      },
      {
        "label": "Standard",
        "value": "LN 9136"
      },
      {
        "label": "Thread diameter",
        "value": "M6 (6 mm)"
      },
      {
        "label": "Length",
        "value": "15 mm"
      },
      {
        "label": "Thread pitch",
        "value": "1.0 mm"
      },
      {
        "label": "Material",
        "value": "Standard Material (STD)"
      },
      {
        "label": "Grade",
        "value": "AISI 302"
      },
      {
        "label": "Finish",
        "value": "Standard (as supplied)"
      },
      {
        "label": "Strength",
        "value": "700 N/mm²"
      },
      {
        "label": "Part code",
        "value": "8I0618"
      }
    ],
    "related": [
      "e46",
      "e47",
      "e48"
    ],
    "seoTitle": "M6 CSK Screw × 15 mm | WELTOQ",
    "seoDescription": "M6 CSK Screw × 15 mm is a countersunk head screw from the WELTOQ catalogue. Manufactured in Standard Material (STD) in grade AISI 302 to standard…",
    "keywords": [
      "M6",
      "m6 csk screw × 15 mm",
      "ln 9136",
      "Countersunk Head Screw",
      "WELTOQ catalogue"
    ],
    "sample": false,
    "featured": false,
    "catalogPage": 43,
    "catalogIntro": "A Standard M6×15 CSK screw is a metric fastener with a 100° countersunk head and an internal hex drive. The conical head seats flush with the surface, leaving a smooth, snag-free finish.",
    "applications": [
      "Flush panel and cover assemblies",
      "Aerospace and transport interiors",
      "Machine guards and cladding",
      "Electronic equipment housings",
      "Precision mechanical assemblies"
    ]
  },
  {
    "id": "e118",
    "sku": "CSK-M6X20",
    "name": "M6 CSK Screw × 20 mm",
    "slug": "m6-csk-screw-20-mm",
    "category": "m6-fasteners",
    "shortDescription": "M6 CSK Screw × 20 mm · LN 9137",
    "fullDescription": "M6 CSK Screw × 20 mm is a countersunk head screw from the WELTOQ catalogue. Manufactured in Standard Material (STD) in grade AISI 302 to standard LN 9137, and a nominal size of M6 × 20 mm. Supplied in production quantities with exact technical data and a matching material/grade selection.",
    "material": "Standard Material (STD)",
    "grade": "AISI 302",
    "finish": "Standard (as supplied)",
    "diameter": "M6",
    "length": "20 mm",
    "threadType": "Metric coarse",
    "threadPitch": "1.0 mm",
    "standard": "LN 9137",
    "strength": "700 N/mm²",
    "propertyClass": "—",
    "fastenerType": "Countersunk Head Screw",
    "remark": "Part 8I0619",
    "availableSizes": [
      "M6 × 20"
    ],
    "price": 13.0,
    "currency": "INR",
    "moq": 100,
    "stockStatus": "in-stock",
    "images": [
      "/products/catalog/csk-m6x20.jpg"
    ],
    "modelPath": null,
    "specs": [
      {
        "label": "Fastener type",
        "value": "Countersunk Head Screw"
      },
      {
        "label": "Standard",
        "value": "LN 9137"
      },
      {
        "label": "Thread diameter",
        "value": "M6 (6 mm)"
      },
      {
        "label": "Length",
        "value": "20 mm"
      },
      {
        "label": "Thread pitch",
        "value": "1.0 mm"
      },
      {
        "label": "Material",
        "value": "Standard Material (STD)"
      },
      {
        "label": "Grade",
        "value": "AISI 302"
      },
      {
        "label": "Finish",
        "value": "Standard (as supplied)"
      },
      {
        "label": "Strength",
        "value": "700 N/mm²"
      },
      {
        "label": "Part code",
        "value": "8I0619"
      }
    ],
    "related": [
      "e46",
      "e47",
      "e48"
    ],
    "seoTitle": "M6 CSK Screw × 20 mm | WELTOQ",
    "seoDescription": "M6 CSK Screw × 20 mm is a countersunk head screw from the WELTOQ catalogue. Manufactured in Standard Material (STD) in grade AISI 302 to standard…",
    "keywords": [
      "M6",
      "m6 csk screw × 20 mm",
      "ln 9137",
      "Countersunk Head Screw",
      "WELTOQ catalogue"
    ],
    "sample": false,
    "featured": false,
    "catalogPage": 44,
    "catalogIntro": "A Standard M6×20 CSK screw is a metric fastener with a 100° countersunk head and an internal hex drive. The conical head seats flush with the surface, leaving a smooth, snag-free finish.",
    "applications": [
      "Flush panel and cover assemblies",
      "Aerospace and transport interiors",
      "Machine guards and cladding",
      "Electronic equipment housings",
      "Precision mechanical assemblies"
    ]
  },
  {
    "id": "e119",
    "sku": "CSK-M6X25",
    "name": "M6 CSK Screw × 25 mm",
    "slug": "m6-csk-screw-25-mm",
    "category": "m6-fasteners",
    "shortDescription": "M6 CSK Screw × 25 mm · LN 9138",
    "fullDescription": "M6 CSK Screw × 25 mm is a countersunk head screw from the WELTOQ catalogue. Manufactured in Standard Material (STD) in grade AISI 302 to standard LN 9138, and a nominal size of M6 × 25 mm. Supplied in production quantities with exact technical data and a matching material/grade selection.",
    "material": "Standard Material (STD)",
    "grade": "AISI 302",
    "finish": "Standard (as supplied)",
    "diameter": "M6",
    "length": "25 mm",
    "threadType": "Metric coarse",
    "threadPitch": "1.0 mm",
    "standard": "LN 9138",
    "strength": "700 N/mm²",
    "propertyClass": "—",
    "fastenerType": "Countersunk Head Screw",
    "remark": "Part 8I0620",
    "availableSizes": [
      "M6 × 25"
    ],
    "price": 13.8,
    "currency": "INR",
    "moq": 100,
    "stockStatus": "in-stock",
    "images": [
      "/products/catalog/csk-m6x25.jpg"
    ],
    "modelPath": null,
    "specs": [
      {
        "label": "Fastener type",
        "value": "Countersunk Head Screw"
      },
      {
        "label": "Standard",
        "value": "LN 9138"
      },
      {
        "label": "Thread diameter",
        "value": "M6 (6 mm)"
      },
      {
        "label": "Length",
        "value": "25 mm"
      },
      {
        "label": "Thread pitch",
        "value": "1.0 mm"
      },
      {
        "label": "Material",
        "value": "Standard Material (STD)"
      },
      {
        "label": "Grade",
        "value": "AISI 302"
      },
      {
        "label": "Finish",
        "value": "Standard (as supplied)"
      },
      {
        "label": "Strength",
        "value": "700 N/mm²"
      },
      {
        "label": "Part code",
        "value": "8I0620"
      }
    ],
    "related": [
      "e46",
      "e47",
      "e48"
    ],
    "seoTitle": "M6 CSK Screw × 25 mm | WELTOQ",
    "seoDescription": "M6 CSK Screw × 25 mm is a countersunk head screw from the WELTOQ catalogue. Manufactured in Standard Material (STD) in grade AISI 302 to standard…",
    "keywords": [
      "M6",
      "m6 csk screw × 25 mm",
      "ln 9138",
      "Countersunk Head Screw",
      "WELTOQ catalogue"
    ],
    "sample": false,
    "featured": false,
    "catalogPage": 45,
    "catalogIntro": "A Standard M6×25 CSK screw is a metric fastener with a 100° countersunk head and an internal hex drive. The conical head seats flush with the surface, leaving a smooth, snag-free finish.",
    "applications": [
      "Flush panel and cover assemblies",
      "Aerospace and transport interiors",
      "Machine guards and cladding",
      "Electronic equipment housings",
      "Precision mechanical assemblies"
    ]
  },
  {
    "id": "e120",
    "sku": "LN-M8",
    "name": "M8 Left-Hand Thread Hex Nut",
    "slug": "m8-left-hand-thread-hex-nut",
    "category": "m8-fasteners",
    "shortDescription": "M8 Left-Hand Thread Hex Nut · DIN 934",
    "fullDescription": "M8 Left-Hand Thread Hex Nut is a left-hand thread hex nut from the WELTOQ catalogue. Manufactured in Standard Material (STD) in grade A4 to standard DIN 934. Supplied in production quantities with exact technical data and a matching material/grade selection.",
    "material": "Standard Material (STD)",
    "grade": "A4",
    "finish": "Standard (as supplied)",
    "diameter": "M8",
    "length": "—",
    "threadType": "Metric coarse",
    "threadPitch": "1.25 mm",
    "standard": "DIN 934",
    "strength": "—",
    "propertyClass": "—",
    "fastenerType": "Left-Hand Thread Hex Nut",
    "remark": "—",
    "availableSizes": [
      "M8"
    ],
    "price": 6.2,
    "currency": "INR",
    "moq": 100,
    "stockStatus": "in-stock",
    "images": [
      "/products/catalog/lhnut-m8.jpg"
    ],
    "modelPath": null,
    "specs": [
      {
        "label": "Fastener type",
        "value": "Left-Hand Thread Hex Nut"
      },
      {
        "label": "Standard",
        "value": "DIN 934"
      },
      {
        "label": "Thread diameter",
        "value": "M8 (8 mm)"
      },
      {
        "label": "Thread pitch",
        "value": "1.25 mm"
      },
      {
        "label": "Material",
        "value": "Standard Material (STD)"
      },
      {
        "label": "Grade",
        "value": "A4"
      },
      {
        "label": "Finish",
        "value": "Standard (as supplied)"
      }
    ],
    "related": [
      "e65",
      "e66",
      "e67"
    ],
    "seoTitle": "M8 Left-Hand Thread Hex Nut | WELTOQ",
    "seoDescription": "M8 Left-Hand Thread Hex Nut is a left-hand thread hex nut from the WELTOQ catalogue. Manufactured in Standard Material (STD) in grade A4 to stand…",
    "keywords": [
      "M8",
      "m8 left-hand thread hex nut",
      "din 934",
      "Left-Hand Thread Hex Nut",
      "WELTOQ catalogue"
    ],
    "sample": false,
    "featured": false,
    "catalogPage": 78,
    "catalogIntro": "A Standard M8 left-hand thread hex nut is a six-sided nut with a left-hand internal thread. It is used where normal rotation would loosen a conventional right-hand fastener, such as rotating shafts and adjusting linkages.",
    "applications": [
      "Rotating shafts and spindles",
      "Adjusting and tensioning linkages",
      "Directional locking assemblies",
      "Repair and replacement applications",
      "General mechanical assemblies"
    ]
  },
  {
    "id": "e121",
    "sku": "NY-M8",
    "name": "M8 Nyloc Lock Nut",
    "slug": "m8-nyloc-lock-nut",
    "category": "m8-fasteners",
    "shortDescription": "M8 Nyloc Lock Nut",
    "fullDescription": "M8 Nyloc Lock Nut is a nyloc lock nut from the WELTOQ catalogue. Manufactured in Standard Material (STD). Supplied in production quantities with exact technical data and a matching material/grade selection.",
    "material": "Standard Material (STD)",
    "grade": "Standard",
    "finish": "Standard (as supplied)",
    "diameter": "M8",
    "length": "—",
    "threadType": "Metric coarse",
    "threadPitch": "1.25 mm",
    "standard": "—",
    "strength": "—",
    "propertyClass": "—",
    "fastenerType": "Nyloc Lock Nut",
    "remark": "—",
    "availableSizes": [
      "M8"
    ],
    "price": 7.2,
    "currency": "INR",
    "moq": 100,
    "stockStatus": "in-stock",
    "images": [
      "/products/catalog/nyloc-m8.jpg"
    ],
    "modelPath": null,
    "specs": [
      {
        "label": "Fastener type",
        "value": "Nyloc Lock Nut"
      },
      {
        "label": "Thread diameter",
        "value": "M8 (8 mm)"
      },
      {
        "label": "Thread pitch",
        "value": "1.25 mm"
      },
      {
        "label": "Material",
        "value": "Standard Material (STD)"
      },
      {
        "label": "Grade",
        "value": "Standard"
      },
      {
        "label": "Finish",
        "value": "Standard (as supplied)"
      }
    ],
    "related": [
      "e65",
      "e66",
      "e67"
    ],
    "seoTitle": "M8 Nyloc Lock Nut | WELTOQ",
    "seoDescription": "M8 Nyloc Lock Nut is a nyloc lock nut from the WELTOQ catalogue. Manufactured in Standard Material (STD). Supplied in production quantities with…",
    "keywords": [
      "M8",
      "m8 nyloc lock nut",
      "Nyloc Lock Nut",
      "WELTOQ catalogue"
    ],
    "sample": false,
    "featured": false,
    "catalogPage": 79,
    "catalogIntro": "A Standard M8 Nyloc lock nut is a hex nut with a nylon collar in its upper section. The nylon grips the screw thread and creates friction that resists loosening under vibration, without the need for a separate washer.",
    "applications": [
      "Vibration-prone assemblies",
      "Automotive and machinery",
      "Rotating and moving components",
      "Outdoor and wet environments",
      "Serviceable bolted joints"
    ]
  },
  {
    "id": "e122",
    "sku": "FA-M8",
    "name": "M8 Floating Anchor Nut",
    "slug": "m8-floating-anchor-nut",
    "category": "m8-fasteners",
    "shortDescription": "M8 Floating Anchor Nut",
    "fullDescription": "M8 Floating Anchor Nut is a floating anchor nut from the WELTOQ catalogue. Manufactured in Standard Material (STD). Supplied in production quantities with exact technical data and a matching material/grade selection.",
    "material": "Standard Material (STD)",
    "grade": "Standard",
    "finish": "Standard (as supplied)",
    "diameter": "M8",
    "length": "—",
    "threadType": "Metric coarse",
    "threadPitch": "1.25 mm",
    "standard": "—",
    "strength": "—",
    "propertyClass": "—",
    "fastenerType": "Floating Anchor Nut",
    "remark": "—",
    "availableSizes": [
      "M8"
    ],
    "price": 9.0,
    "currency": "INR",
    "moq": 100,
    "stockStatus": "in-stock",
    "images": [
      "/products/catalog/floating-m8.jpg"
    ],
    "modelPath": null,
    "specs": [
      {
        "label": "Fastener type",
        "value": "Floating Anchor Nut"
      },
      {
        "label": "Thread diameter",
        "value": "M8 (8 mm)"
      },
      {
        "label": "Thread pitch",
        "value": "1.25 mm"
      },
      {
        "label": "Material",
        "value": "Standard Material (STD)"
      },
      {
        "label": "Grade",
        "value": "Standard"
      },
      {
        "label": "Finish",
        "value": "Standard (as supplied)"
      }
    ],
    "related": [
      "e65",
      "e66",
      "e67"
    ],
    "seoTitle": "M8 Floating Anchor Nut | WELTOQ",
    "seoDescription": "M8 Floating Anchor Nut is a floating anchor nut from the WELTOQ catalogue. Manufactured in Standard Material (STD). Supplied in production quanti…",
    "keywords": [
      "M8",
      "m8 floating anchor nut",
      "Floating Anchor Nut",
      "WELTOQ catalogue"
    ],
    "sample": false,
    "featured": false,
    "catalogPage": 80,
    "catalogIntro": "A Standard M8 floating anchor nut is a two-lug nut plate with a self-aligning nut element that moves within its retainer. It compensates for hole misalignment and speeds up panel assembly.",
    "applications": [
      "Aircraft and airframe panels",
      "Access doors and covers",
      "Thin-sheet and composite structures",
      "Equipment enclosures",
      "Repeatedly serviced assemblies"
    ]
  },
  {
    "id": "e123",
    "sku": "FX-M8",
    "name": "M8 Fixed Anchor Nut",
    "slug": "m8-fixed-anchor-nut",
    "category": "m8-fasteners",
    "shortDescription": "M8 Fixed Anchor Nut",
    "fullDescription": "M8 Fixed Anchor Nut is a fixed anchor nut from the WELTOQ catalogue. Manufactured in Standard Material (STD). Supplied in production quantities with exact technical data and a matching material/grade selection.",
    "material": "Standard Material (STD)",
    "grade": "Standard",
    "finish": "Standard (as supplied)",
    "diameter": "M8",
    "length": "—",
    "threadType": "Metric coarse",
    "threadPitch": "1.25 mm",
    "standard": "—",
    "strength": "—",
    "propertyClass": "—",
    "fastenerType": "Fixed Anchor Nut",
    "remark": "—",
    "availableSizes": [
      "M8"
    ],
    "price": 8.0,
    "currency": "INR",
    "moq": 100,
    "stockStatus": "in-stock",
    "images": [
      "/products/catalog/fixed-m8.jpg"
    ],
    "modelPath": null,
    "specs": [
      {
        "label": "Fastener type",
        "value": "Fixed Anchor Nut"
      },
      {
        "label": "Thread diameter",
        "value": "M8 (8 mm)"
      },
      {
        "label": "Thread pitch",
        "value": "1.25 mm"
      },
      {
        "label": "Material",
        "value": "Standard Material (STD)"
      },
      {
        "label": "Grade",
        "value": "Standard"
      },
      {
        "label": "Finish",
        "value": "Standard (as supplied)"
      }
    ],
    "related": [
      "e65",
      "e66",
      "e67"
    ],
    "seoTitle": "M8 Fixed Anchor Nut | WELTOQ",
    "seoDescription": "M8 Fixed Anchor Nut is a fixed anchor nut from the WELTOQ catalogue. Manufactured in Standard Material (STD). Supplied in production quantities w…",
    "keywords": [
      "M8",
      "m8 fixed anchor nut",
      "Fixed Anchor Nut",
      "WELTOQ catalogue"
    ],
    "sample": false,
    "featured": false,
    "catalogPage": 81,
    "catalogIntro": "A Standard M8 fixed anchor nut is a two-lug nut plate with a fixed, self-locking nut element. It provides a permanent, high-strength threaded anchor in thin panels and structures.",
    "applications": [
      "Aircraft and airframe panels",
      "Access doors and covers",
      "Thin-sheet and composite structures",
      "Equipment enclosures",
      "Repeatedly serviced assemblies"
    ]
  },
  {
    "id": "e124",
    "sku": "W-M8",
    "name": "M8 Plain Washer",
    "slug": "m8-plain-washer",
    "category": "m8-fasteners",
    "shortDescription": "M8 Plain Washer · DIN 125",
    "fullDescription": "M8 Plain Washer is a plain washer from the WELTOQ catalogue. Manufactured in Standard Material (STD) in grade A4 to standard DIN 125. Supplied in production quantities with exact technical data and a matching material/grade selection.",
    "material": "Standard Material (STD)",
    "grade": "A4",
    "finish": "Standard (as supplied)",
    "diameter": "M8",
    "length": "—",
    "threadType": "—",
    "threadPitch": "—",
    "standard": "DIN 125",
    "strength": "—",
    "propertyClass": "—",
    "fastenerType": "Plain Washer",
    "remark": "—",
    "availableSizes": [
      "M8"
    ],
    "price": 3.0,
    "currency": "INR",
    "moq": 100,
    "stockStatus": "in-stock",
    "images": [
      "/products/catalog/washer-m8.jpg"
    ],
    "modelPath": null,
    "specs": [
      {
        "label": "Fastener type",
        "value": "Plain Washer"
      },
      {
        "label": "Standard",
        "value": "DIN 125"
      },
      {
        "label": "Thread diameter",
        "value": "M8 (8 mm)"
      },
      {
        "label": "Material",
        "value": "Standard Material (STD)"
      },
      {
        "label": "Grade",
        "value": "A4"
      },
      {
        "label": "Finish",
        "value": "Standard (as supplied)"
      }
    ],
    "related": [
      "e65",
      "e66",
      "e67"
    ],
    "seoTitle": "M8 Plain Washer | WELTOQ",
    "seoDescription": "M8 Plain Washer is a plain washer from the WELTOQ catalogue. Manufactured in Standard Material (STD) in grade A4 to standard DIN 125. Supplied in…",
    "keywords": [
      "M8",
      "m8 plain washer",
      "din 125",
      "Plain Washer",
      "WELTOQ catalogue"
    ],
    "sample": false,
    "featured": false,
    "catalogPage": 82,
    "catalogIntro": "A Standard M8 plain washer is a flat, circular metal disc with a central hole, used under a nut or bolt head to spread the clamping load and protect the mating surface. It conforms to DIN 125 and is manufactured from A4 stainless steel.",
    "applications": [
      "Distributing bolt and nut load",
      "Protecting soft or painted surfaces",
      "Electrical and electronic assemblies",
      "Robotics and precision mechanisms",
      "General mechanical assemblies"
    ]
  },
  {
    "id": "e125",
    "sku": "TR-M8",
    "name": "M8 Threaded Rivet",
    "slug": "m8-threaded-rivet",
    "category": "m8-fasteners",
    "shortDescription": "M8 Threaded Rivet · DIN 125",
    "fullDescription": "M8 Threaded Rivet is a threaded rivet from the WELTOQ catalogue. Manufactured in Standard Material (STD) in grade A4 to standard DIN 125. Supplied in production quantities with exact technical data and a matching material/grade selection.",
    "material": "Standard Material (STD)",
    "grade": "A4",
    "finish": "Standard (as supplied)",
    "diameter": "M8",
    "length": "—",
    "threadType": "Metric coarse",
    "threadPitch": "1.25 mm",
    "standard": "DIN 125",
    "strength": "—",
    "propertyClass": "—",
    "fastenerType": "Threaded Rivet",
    "remark": "—",
    "availableSizes": [
      "M8"
    ],
    "price": 5.8,
    "currency": "INR",
    "moq": 100,
    "stockStatus": "in-stock",
    "images": [
      "/products/catalog/rivet-m8.jpg"
    ],
    "modelPath": null,
    "specs": [
      {
        "label": "Fastener type",
        "value": "Threaded Rivet"
      },
      {
        "label": "Standard",
        "value": "DIN 125"
      },
      {
        "label": "Thread diameter",
        "value": "M8 (8 mm)"
      },
      {
        "label": "Thread pitch",
        "value": "1.25 mm"
      },
      {
        "label": "Material",
        "value": "Standard Material (STD)"
      },
      {
        "label": "Grade",
        "value": "A4"
      },
      {
        "label": "Finish",
        "value": "Standard (as supplied)"
      }
    ],
    "related": [
      "e65",
      "e66",
      "e67"
    ],
    "seoTitle": "M8 Threaded Rivet | WELTOQ",
    "seoDescription": "M8 Threaded Rivet is a threaded rivet from the WELTOQ catalogue. Manufactured in Standard Material (STD) in grade A4 to standard DIN 125. Supplie…",
    "keywords": [
      "M8",
      "m8 threaded rivet",
      "din 125",
      "Threaded Rivet",
      "WELTOQ catalogue"
    ],
    "sample": false,
    "featured": false,
    "catalogPage": 83,
    "catalogIntro": "A Standard M8 threaded rivet is a blind-installed threaded insert that provides strong, reusable metal threads in thin sheet material. It is set from one side with a rivet nut tool, leaving a flush or low-profile finish.",
    "applications": [
      "Thin sheet-metal assemblies",
      "Enclosures and covers",
      "Automotive and appliance panels",
      "Modular frames and profiles",
      "Serviceable bolted joints"
    ]
  },
  {
    "id": "e126",
    "sku": "SB",
    "name": "Spherical Bearing",
    "slug": "spherical-bearing",
    "category": "special-joints",
    "shortDescription": "Spherical Bearing",
    "fullDescription": "Spherical Bearing is a special joint from the WELTOQ catalogue. Manufactured in Standard Material (STD). Supplied in production quantities with exact technical data and a matching material/grade selection.",
    "material": "Standard Material (STD)",
    "grade": "Standard",
    "finish": "Standard (as supplied)",
    "diameter": "—",
    "length": "—",
    "threadType": "—",
    "threadPitch": "—",
    "standard": "—",
    "strength": "—",
    "propertyClass": "—",
    "fastenerType": "Special Joint",
    "remark": "—",
    "availableSizes": [
      "Standard"
    ],
    "price": null,
    "currency": "INR",
    "moq": 100,
    "stockStatus": "made-to-order",
    "images": [
      "/products/catalog/spherical-bearing.jpg"
    ],
    "modelPath": null,
    "specs": [
      {
        "label": "Fastener type",
        "value": "Special Joint"
      },
      {
        "label": "Material",
        "value": "Standard Material (STD)"
      },
      {
        "label": "Grade",
        "value": "Standard"
      },
      {
        "label": "Finish",
        "value": "Standard (as supplied)"
      }
    ],
    "related": [
      "e01",
      "e02",
      "e03"
    ],
    "seoTitle": "Spherical Bearing | WELTOQ",
    "seoDescription": "Spherical Bearing is a special joint from the WELTOQ catalogue. Manufactured in Standard Material (STD). Supplied in production quantities with e…",
    "keywords": [
      "Spherical Bearing",
      "spherical bearing",
      "Special Joint",
      "WELTOQ catalogue"
    ],
    "sample": false,
    "featured": false,
    "catalogPage": 84,
    "catalogIntro": "A spherical plain bearing is a one-piece bearing with an inner ring and an outer ring separated by a spherical sliding surface. It accommodates misalignment and combined radial and axial loads.",
    "applications": [
      "Steering and suspension linkages",
      "Hydraulic cylinder rod ends",
      "Oscillating and tilting mechanisms",
      "Industrial machinery",
      "Heavy-duty pivoting joints"
    ]
  },
  {
    "id": "e127",
    "sku": "AH-EBLM",
    "name": "Articulated Head EBLM",
    "slug": "articulated-head-eblm",
    "category": "special-joints",
    "shortDescription": "Articulated Head EBLM",
    "fullDescription": "Articulated Head EBLM is a special joint from the WELTOQ catalogue. Manufactured in Standard Material (STD). Supplied in production quantities with exact technical data and a matching material/grade selection.",
    "material": "Standard Material (STD)",
    "grade": "Standard",
    "finish": "Standard (as supplied)",
    "diameter": "—",
    "length": "—",
    "threadType": "—",
    "threadPitch": "—",
    "standard": "—",
    "strength": "—",
    "propertyClass": "—",
    "fastenerType": "Special Joint",
    "remark": "—",
    "availableSizes": [
      "Standard"
    ],
    "price": null,
    "currency": "INR",
    "moq": 100,
    "stockStatus": "made-to-order",
    "images": [
      "/products/catalog/rod-eblm.jpg"
    ],
    "modelPath": null,
    "specs": [
      {
        "label": "Fastener type",
        "value": "Special Joint"
      },
      {
        "label": "Material",
        "value": "Standard Material (STD)"
      },
      {
        "label": "Grade",
        "value": "Standard"
      },
      {
        "label": "Finish",
        "value": "Standard (as supplied)"
      }
    ],
    "related": [
      "e126"
    ],
    "seoTitle": "Articulated Head EBLM | WELTOQ",
    "seoDescription": "Articulated Head EBLM is a special joint from the WELTOQ catalogue. Manufactured in Standard Material (STD). Supplied in production quantities wi…",
    "keywords": [
      "Articulated Head EBLM",
      "articulated head eblm",
      "Special Joint",
      "WELTOQ catalogue"
    ],
    "sample": false,
    "featured": false,
    "catalogPage": 85,
    "catalogIntro": "An articulated head EBLM is a rod end bearing with a spherical plain bearing in its eye and an external (male) thread on the shank. It accommodates misalignment in linkages and control rods.",
    "applications": [
      "Control rods and linkages",
      "Steering and suspension systems",
      "Actuators and cylinders",
      "Adjustable tie rods",
      "Industrial motion mechanisms"
    ]
  },
  {
    "id": "e128",
    "sku": "AH-EBRM",
    "name": "Articulated Head EBRM",
    "slug": "articulated-head-ebrm",
    "category": "special-joints",
    "shortDescription": "Articulated Head EBRM",
    "fullDescription": "Articulated Head EBRM is a special joint from the WELTOQ catalogue. Manufactured in Standard Material (STD). Supplied in production quantities with exact technical data and a matching material/grade selection.",
    "material": "Standard Material (STD)",
    "grade": "Standard",
    "finish": "Standard (as supplied)",
    "diameter": "—",
    "length": "—",
    "threadType": "—",
    "threadPitch": "—",
    "standard": "—",
    "strength": "—",
    "propertyClass": "—",
    "fastenerType": "Special Joint",
    "remark": "—",
    "availableSizes": [
      "Standard"
    ],
    "price": null,
    "currency": "INR",
    "moq": 100,
    "stockStatus": "made-to-order",
    "images": [
      "/products/catalog/rod-ebrm.jpg"
    ],
    "modelPath": null,
    "specs": [
      {
        "label": "Fastener type",
        "value": "Special Joint"
      },
      {
        "label": "Material",
        "value": "Standard Material (STD)"
      },
      {
        "label": "Grade",
        "value": "Standard"
      },
      {
        "label": "Finish",
        "value": "Standard (as supplied)"
      }
    ],
    "related": [
      "e126",
      "e127"
    ],
    "seoTitle": "Articulated Head EBRM | WELTOQ",
    "seoDescription": "Articulated Head EBRM is a special joint from the WELTOQ catalogue. Manufactured in Standard Material (STD). Supplied in production quantities wi…",
    "keywords": [
      "Articulated Head EBRM",
      "articulated head ebrm",
      "Special Joint",
      "WELTOQ catalogue"
    ],
    "sample": false,
    "featured": false,
    "catalogPage": 86,
    "catalogIntro": "An articulated head EBRM is a rod end bearing with a spherical plain bearing in its eye and an internal (female) thread on the shank. It accommodates misalignment in linkages and control rods.",
    "applications": [
      "Control rods and linkages",
      "Steering and suspension systems",
      "Actuators and cylinders",
      "Adjustable tie rods",
      "Industrial motion mechanisms"
    ]
  },
  {
    "id": "e129",
    "sku": "QT-BOLT",
    "name": "Quarter-Turn Bolt",
    "slug": "quarter-turn-bolt",
    "category": "quarter-turn-fasteners",
    "shortDescription": "Quarter-Turn Bolt",
    "fullDescription": "Quarter-Turn Bolt is a quarter-turn fastener from the WELTOQ catalogue. Manufactured in Standard Material (STD). Supplied in production quantities with exact technical data and a matching material/grade selection.",
    "material": "Standard Material (STD)",
    "grade": "Standard",
    "finish": "Standard (as supplied)",
    "diameter": "—",
    "length": "—",
    "threadType": "—",
    "threadPitch": "—",
    "standard": "—",
    "strength": "—",
    "propertyClass": "—",
    "fastenerType": "Quarter-Turn Fastener",
    "remark": "—",
    "availableSizes": [
      "Standard"
    ],
    "price": null,
    "currency": "INR",
    "moq": 100,
    "stockStatus": "quote-only",
    "images": [
      "/products/catalog/qt-stud.jpg"
    ],
    "modelPath": null,
    "specs": [
      {
        "label": "Fastener type",
        "value": "Quarter-Turn Fastener"
      },
      {
        "label": "Material",
        "value": "Standard Material (STD)"
      },
      {
        "label": "Grade",
        "value": "Standard"
      },
      {
        "label": "Finish",
        "value": "Standard (as supplied)"
      }
    ],
    "related": [
      "e01",
      "e02",
      "e03"
    ],
    "seoTitle": "Quarter-Turn Bolt | WELTOQ",
    "seoDescription": "Quarter-Turn Bolt is a quarter-turn fastener from the WELTOQ catalogue. Manufactured in Standard Material (STD). Supplied in production quantitie…",
    "keywords": [
      "Quarter-Turn Bolt",
      "quarter-turn bolt",
      "Quarter-Turn Fastener",
      "WELTOQ catalogue"
    ],
    "sample": false,
    "featured": false,
    "catalogPage": 87,
    "catalogIntro": "A quarter-turn bolt (stud) is a quick-release fastener with a cross pin that engages a cam receptacle. A quarter turn locks or releases the panel without tools.",
    "applications": [
      "Access panels and service covers",
      "Aircraft and vehicle cowlings",
      "Equipment enclosures",
      "Quick-release hatches",
      "Maintenance-friendly assemblies"
    ]
  },
  {
    "id": "e130",
    "sku": "QT-REC",
    "name": "Quarter-Turn Receptacle",
    "slug": "quarter-turn-receptacle",
    "category": "quarter-turn-fasteners",
    "shortDescription": "Quarter-Turn Receptacle",
    "fullDescription": "Quarter-Turn Receptacle is a quarter-turn fastener from the WELTOQ catalogue. Manufactured in Standard Material (STD). Supplied in production quantities with exact technical data and a matching material/grade selection.",
    "material": "Standard Material (STD)",
    "grade": "Standard",
    "finish": "Standard (as supplied)",
    "diameter": "—",
    "length": "—",
    "threadType": "—",
    "threadPitch": "—",
    "standard": "—",
    "strength": "—",
    "propertyClass": "—",
    "fastenerType": "Quarter-Turn Fastener",
    "remark": "—",
    "availableSizes": [
      "Standard"
    ],
    "price": null,
    "currency": "INR",
    "moq": 100,
    "stockStatus": "quote-only",
    "images": [
      "/products/catalog/qt-receptacle.jpg"
    ],
    "modelPath": null,
    "specs": [
      {
        "label": "Fastener type",
        "value": "Quarter-Turn Fastener"
      },
      {
        "label": "Material",
        "value": "Standard Material (STD)"
      },
      {
        "label": "Grade",
        "value": "Standard"
      },
      {
        "label": "Finish",
        "value": "Standard (as supplied)"
      }
    ],
    "related": [
      "e129"
    ],
    "seoTitle": "Quarter-Turn Receptacle | WELTOQ",
    "seoDescription": "Quarter-Turn Receptacle is a quarter-turn fastener from the WELTOQ catalogue. Manufactured in Standard Material (STD). Supplied in production qua…",
    "keywords": [
      "Quarter-Turn Receptacle",
      "quarter-turn receptacle",
      "Quarter-Turn Fastener",
      "WELTOQ catalogue"
    ],
    "sample": false,
    "featured": false,
    "catalogPage": 88,
    "catalogIntro": "A quarter-turn receptacle is the fixed half of a quick-release fastener. Its internal cam engages the stud cross pin and locks the panel with a quarter turn.",
    "applications": [
      "Access panels and service covers",
      "Aircraft and vehicle cowlings",
      "Equipment enclosures",
      "Quick-release hatches",
      "Maintenance-friendly assemblies"
    ]
  },
  {
    "id": "e131",
    "sku": "QT-RET",
    "name": "Quarter-Turn Retainer",
    "slug": "quarter-turn-retainer",
    "category": "quarter-turn-fasteners",
    "shortDescription": "Quarter-Turn Retainer",
    "fullDescription": "Quarter-Turn Retainer is a quarter-turn fastener from the WELTOQ catalogue. Manufactured in Standard Material (STD). Supplied in production quantities with exact technical data and a matching material/grade selection.",
    "material": "Standard Material (STD)",
    "grade": "Standard",
    "finish": "Standard (as supplied)",
    "diameter": "—",
    "length": "—",
    "threadType": "—",
    "threadPitch": "—",
    "standard": "—",
    "strength": "—",
    "propertyClass": "—",
    "fastenerType": "Quarter-Turn Fastener",
    "remark": "—",
    "availableSizes": [
      "Standard"
    ],
    "price": null,
    "currency": "INR",
    "moq": 100,
    "stockStatus": "quote-only",
    "images": [
      "/products/catalog/qt-retainer.jpg"
    ],
    "modelPath": null,
    "specs": [
      {
        "label": "Fastener type",
        "value": "Quarter-Turn Fastener"
      },
      {
        "label": "Material",
        "value": "Standard Material (STD)"
      },
      {
        "label": "Grade",
        "value": "Standard"
      },
      {
        "label": "Finish",
        "value": "Standard (as supplied)"
      }
    ],
    "related": [
      "e129",
      "e130"
    ],
    "seoTitle": "Quarter-Turn Retainer | WELTOQ",
    "seoDescription": "Quarter-Turn Retainer is a quarter-turn fastener from the WELTOQ catalogue. Manufactured in Standard Material (STD). Supplied in production quant…",
    "keywords": [
      "Quarter-Turn Retainer",
      "quarter-turn retainer",
      "Quarter-Turn Fastener",
      "WELTOQ catalogue"
    ],
    "sample": false,
    "featured": false,
    "catalogPage": 89,
    "catalogIntro": "A quarter-turn retainer is a spring plate that holds the stud captive in the panel when the fastener is open, preventing loss during servicing.",
    "applications": [
      "Captive stud retention",
      "Access panels and service covers",
      "Aircraft and vehicle cowlings",
      "Equipment enclosures",
      "Quick-release hatches"
    ]
  }
];

export const productBySlug = (slug: string) => products.find((p) => p.slug === slug);
export const productById = (id: string) => products.find((p) => p.id === id);

/** Every product uses the same standard material; grade is the selectable variable. */
export const DEFAULT_MATERIAL_NAME = "Standard Material (STD)";

export function gradeOptionsFor(product: { category: string; grade: string }): string[] {
  const order = ["A4-80", "A4", "A2", "AISI 302", "Standard"];
  const values = new Set<string>();
  if (product.grade && product.grade !== "—") values.add(product.grade);
  for (const p of products) {
    if (p.category === product.category && p.grade && p.grade !== "—" && p.grade !== "N/A") {
      values.add(p.grade);
    }
  }
  if (values.size === 0) values.add("Standard");
  return [...values].sort((a, b) => {
    const ia = order.indexOf(a);
    const ib = order.indexOf(b);
    return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
  });
}

export const filterOptions = {
  materials: [...new Set(products.map((p) => p.material))],
  grades: [...new Set(products.map((p) => p.grade))],
  diameters: [...new Set(products.map((p) => p.diameter))],
  finishes: [...new Set(products.map((p) => p.finish))],
  threads: [...new Set(products.map((p) => p.threadType))],
  availability: ['in-stock', 'low-stock', 'made-to-order', 'quote-only'] as const,
};
