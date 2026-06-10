export const siteConfig = {
  companyName: "YOUR COMPANY NAME",
  carInquiryGoogleForm:
    "https://docs.google.com/forms/d/e/1FAIpQLSea8b5bmzQ3YikWbwWVI1QMALNIjn8bgqNdTEywLw2eLW0KOg/viewform?usp=publish-editor",

  tagline: "Reliable 7-Seater Vehicle Services",

  // 👇 MULTIPLE PEOPLE HANDLING ENQUIRIES
  enquiryHandlers: [
    {
      name: "Person 1",
      imgSrc:
        "https://simplyilm.com/wp-content/uploads/2017/08/temporary-profile-placeholder-1.jpg",
      phone: "+91XXXXXXXXXX",
      whatsapp: "91XXXXXXXXXX",
    },
    {
      name: "Person 2",
      // imgSrc: "https://simplyilm.com/wp-content/uploads/2017/08/temporary-profile-placeholder-1.jpg",
      phone: "+91XXXXXXXXXX",
      whatsapp: "91XXXXXXXXXX",
    },
  ],

  // 👇 SERVICES
  services: [
    { id: "airport", name: "Airport Transfers" },
    { id: "local", name: "Local City Travel" },
    { id: "outstation", name: "Outstation Trips" },
    { id: "family", name: "Family Tours" },
    { id: "corporate", name: "Corporate Travel" },
  ],

  // 👇 VEHICLES (SCALABLE STRUCTURE)
  vehicles: [
    {
      id: "v1",
      name: "Vehicle 1",
      desc: "7 Seater • AC • Comfortable",
      seats: 7,
      ac: true,
      type: "Comfort",
      image: "",
      active: true,
    },
    {
      id: "v2",
      name: "Vehicle 2",
      desc: "7 Seater • AC • Premium",
      seats: 7,
      ac: true,
      type: "Premium",
      image: "",
      active: true,
    },
  ],

  // 👇 TESTIMONIALS
  testimonials: [
    {
      id: "t1",
      text: "Great service and clean vehicle!",
      author: "Customer 1",
    },
    {
      id: "t2",
      text: "Driver was very professional.",
      author: "Customer 2",
    },
    {
      id: "t3",
      text: "Driver was good.",
      author: "Customer 3",
    },
    {
      id: "t4",
      text: "Great service.",
      author: "Customer 4",
    },
  ],

  contact: {
    primaryPhone: "+91XXXXXXXXXX",
    primaryWhatsapp: "+91XXXXXXXXXX",
  },
};
