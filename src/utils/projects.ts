const allProjects = [
  {
    title: "Photo generator",
    description:
      "This project is a photo generator for events of the MedSystems Group. It allows users to create personalized photos for events, making it easier to share and promote the company's activities on social media.",
    link: "https://euvou.volnewmer.com.br/?event=1",
    images: [
      {
        image: "/img/events/event-image.png",
        text: "Example of the generated image for the event.",
        width: 1905,
        height: 500,
      },
      {
        image: "/img/events/screen-capture.gif",
        text: "Example of the generated image for the event.",
        width: 2532,
        height: 1912,
      },
      {
        image: "/img/events/event.png",
        text: "Example of the generated image for the event.",
        width: 2532,
        height: 1912,
      },
    ],
    year: 2026,
    techs: ["Next.js", "GSAP", "MUI", "TypeScript", "ExpressJS"],
  },
  {
    title: "Assinatura de E-mail - Grupo Medsystems",
    description: "Custom email signature for the Medsystems Group",
    link: "https://medsystemsassinatura.vercel.app/",
    android: "",
    ios: "",
    images: [
      {
        image: "/img/signature/signature.png",
        text: "Email signature logo",
        width: 1905,
        height: 500,
      },
      {
        image: "/img/signature/screens.png",
        text: "Email signature logo",
      },
      {
        image: "/img/signature/scene.png",
        text: "Email signature logo",
      },
    ],
    year: 2026,
    techs: ["Next.js", "MUI", "TypeScript"],
  },
  {
    title: "heart-switch-react-native",
    description:
      "A heart-shaped toggle switch component for React Native applications.",
    link: "https://www.npmjs.com/package/heart-switch-react-native",
    images: [
      {
        image: "/img/heartSwitch/heartSwitch.gif",
        text: "Heart switch examples",
        width: 1905,
        height: 500,
      },
    ],
    year: 2026,
    techs: ["React Native", "Reanimated", "TypeScript"],
  },
  {
    title: "Portal do Cliente — Medsystems",
    description:
      "Built the Medsystems customer portal website, centralizing customer services in one place. The website receives 1,000+ visits per day; the companion app is available on Android and iOS.",
    link: "",
    android:
      "https://play.google.com/store/apps/details?id=com.medsystems.portalcliente",
    ios: "https://apps.apple.com/br/app/portal-do-cliente-medsystems/id6747050166",
    images: [
      {
        image: "/img/portalClienteApp/portal.png",
        text: "Portal do cliente - MedSystems logo",
        width: 1905,
        height: 500,
      },
      {
        image: "/img/portalClienteApp/scene.gif",
        text: "Portal do cliente - Screens animation",
      },
      {
        image: "/img/portalClienteApp/screens.png",
        text: "Portal do cliente - Screens",
      },
    ],
    year: 2025,
    techs: ["React Native", "TypeScript"],
  },
  {
    title: "Portal Vendedor — Medsystems",
    description:
      "Built a sales management app that gives the commercial team a unified, real-time view of sales activities and customer relationships.",
    link: "",
    android:
      "https://play.google.com/store/apps/details?id=com.medsystems.portalvendedor",
    ios: "https://apps.apple.com/br/app/portal-vendedor-medsystems/id6748354446",
    images: [
      {
        image: "/img/portalVendedor/portalVendedor.png",
        text: "Portal Vendedor - MedSystems logo",
        width: 1905,
        height: 500,
      },
      {
        image: "/img/portalVendedor/scene.gif",
        text: "Portal Vendedor - MedSystems logo",
      },
      {
        image: "/img/portalVendedor/screens.png",
        text: "Portal Vendedor - MedSystems logo",
      },
    ],
    year: 2025,
    techs: ["React Native", "TypeScript"],
  },
  {
    title: "SkinSales — Medsystems",
    description:
      "Built a proposal-generation app for Medsystems employees, helping the team prepare sales proposals from mobile.",
    link: "",
    android:
      "https://play.google.com/store/apps/details?id=com.aeskins.propostasvendas",
    images: [
      {
        image: "/img/skinSales/skinSales.png",
        text: "SkinSales logo",
        width: 1905,
        height: 500,
      },
      {
        image: "/img/skinSales/screens.png",
        text: "SkinSales - Screens animation",
      },
      {
        image: "/img/skinSales/scene.gif",
        text: "SkinSales - Screens",
      },
    ],
    year: 2025,
    techs: ["React Native", "TypeScript"],
  },
  {
    title: "MedCalendar",
    description: "Built a web app for scheduling equipment demonstrations.",
    link: "https://med-calendar.vercel.app/",
    android: "",
    ios: "",
    images: [
      {
        image: "/img/medCalendar/medCalendar.png",
        text: "MedCalendar logo",
        width: 1905,
        height: 500,
      },
    ],
    year: 2025,
    techs: ["Next.js", "MUI", "TypeScript", "React calendar"],
  },
  {
    title: "MedStock",
    description:
      "Built a customer stock-management web app that generates a purchase order in the company ERP when a product reaches its minimum stock level.",
    link: "https://comunidade.medsystems.com.br/",
    android: "",
    ios: "",
    images: [
      {
        image: "/img/medStock/medStock.png",
        text: "MedStock logo",
        width: 1905,
        height: 500,
      },
      {
        image: "/img/medStock/scene.gif",
        text: "MedStock - Screens animation",
      },
      {
        image: "/img/medStock/screens.png",
        text: "MedStock - Screens",
      },
    ],
    year: 2025,
    techs: ["Next.js", "TypeScript", "React Query"],
  },
  {
    title: "MedSales — Medsystems",
    description:
      "Built a proposal-generation app for Medsystems employees, helping the team prepare sales proposals from mobile.",
    link: "",
    android:
      "https://play.google.com/store/apps/details?id=com.medsystems.propostasvendas",
    ios: "https://apps.apple.com/br/app/medsales/id6471970812",
    images: [
      {
        image: "/img/medSales/medsales.png",
        text: "MedSales logo",
        width: 1905,
        height: 500,
      },
      {
        image: "/img/medSales/scene.gif",
        text: "MedSales - Screens animation",
      },
      {
        image: "/img/medSales/screens.png",
        text: "MedSales - Screens",
      },
    ],
    year: 2024,
    techs: ["React Native", "TypeScript"],
  },
  {
    title: "MedInventory",
    description:
      "Built a logistics inventory app with barcode and data-matrix scanning integrated with the company ERP, eliminating manual code typing in stock checks and updating inventory data automatically.",
    link: "",
    android:
      "https://play.google.com/store/apps/details?id=br.com.helpdesk.medsystems.medinventory",
    ios: "https://apps.apple.com/br/app/medinventory/id6474357759",
    images: [
      {
        image: "/img/medInventory/medInventory.png",
        text: "MedInventory logo",
        width: 1905,
        height: 500,
      },
      {
        image: "/img/medInventory/screens.png",
        text: "MedInventory - Screens",
      },
      {
        image: "/img/medInventory/scene.gif",
        text: "MedInventory - Screens animation",
      },
    ],
    year: 2024,
    techs: ["React Native", "TypeScript", "ERP integration"],
  },
  {
    title: "MedEntregas",
    description:
      "Built a delivery app for employees to record, track, and monitor deliveries.",
    link: "",
    android:
      "https://play.google.com/store/apps/details?id=br.com.helpdesk.medsystems.app",
    ios: "https://apps.apple.com/br/app/medentregas/id6471966535",
    images: [
      {
        image: "/img/medEntregas/medEntregas.png",
        text: "MedEntregas logo",
        width: 1905,
        height: 500,
      },
      {
        image: "/img/medEntregas/scene.gif",
        text: "MedEntregas - Screens animation",
      },
      {
        image: "/img/medEntregas/screens.png",
        text: "MedEntregas - Screens",
      },
    ],
    year: 2024,
    techs: ["React Native", "TypeScript"],
  },
  {
    title: "Hortifruti Natural da Terra",
    description:
      "Contributed to the React Native e-commerce app for Hortifruti Natural da Terra during a fully remote engagement at WebJump. Across the WebJump e-commerce work, applied DDD with GraphQL, Adobe Commerce, and Adyen; reached 96% Jest coverage in two months, reduced GraphQL request time by 70%+, and used Branch.io deep links converting 5,000+ users per day. The app rating improved from 2 to 4 stars.",
    link: "",
    android:
      "https://play.google.com/store/apps/details?id=br.com.hortifruti.app",
    ios: "https://apps.apple.com/br/app/hortifruti-novo/id1583936154",
    images: [
      {
        image: "/img/hortifruti/ht.png",
        text: "Hortifruti logo",
        width: 1905,
        height: 500,
      },
    ],
    year: 2024,
    techs: [
      "React Native",
      "TypeScript",
      "DDD",
      "GraphQL",
      "Adobe Commerce",
      "Adyen",
      "Jest",
      "Bitrise CI/CD",
    ],
  },
  {
    title: "Broto",
    description:
      "Built a React Native e-commerce app for Broto, an agricultural marketplace from one of Brazil's largest banks. The WebJump implementation used DDD, GraphQL, Adobe Commerce, Adyen, Jest, and Bitrise CI/CD.",
    link: "",
    android: "https://play.google.com/store/apps/details?id=broto.mobile.app",
    ios: "https://apps.apple.com/br/app/broto/id1619769755",
    images: [
      {
        image: "/img/broto/broto.png",
        text: "Broto logo",
        width: 1905,
        height: 500,
      },
      {
        image: "/img/broto/screens.png",
        text: "Broto - Screens",
      },
      {
        image: "/img/broto/scene.gif",
        text: "Broto - Screens animation",
      },
    ],
    year: 2023,
    techs: [
      "React Native",
      "TypeScript",
      "DDD",
      "GraphQL",
      "Adobe Commerce",
      "Adyen",
      "Jest",
      "Bitrise CI/CD",
    ],
  },
];

const featuredProjectTitles = [
  "MedSales — Medsystems",
  "Portal do Cliente — Medsystems",
  "Portal Vendedor — Medsystems",
  "MedInventory",
  "SkinSales — Medsystems",
  "Broto",
  "Hortifruti Natural da Terra",
];

const experimentTitles = [
  "Assinatura de E-mail - Grupo Medsystems",
  "heart-switch-react-native",
  "Photo generator",
];

export const projects = [
  ...featuredProjectTitles.flatMap((title) =>
    allProjects.filter((project) => project.title === title),
  ),
  ...allProjects.filter(
    (project) =>
      !featuredProjectTitles.includes(project.title) &&
      !experimentTitles.includes(project.title),
  ),
];

export const experiments = allProjects.filter((project) =>
  experimentTitles.includes(project.title),
);
