export default function sitemap() {
  const baseUrl = "https://marketiqjunction.in";
  const lastModified = new Date();

  const routes = [
    "",
    "/aboutus",
    "/contact",
    "/Contactus",
    "/GoogleMyBusiness",
    "/marketingsolution",
    "/seo",
    "/videoediting",
    "/webdesign",
    "/youtube",
    "/Knowmore/OurStory",
    "/Knowmore/ProductPricing",
    "/Knowmore/Contact",
    "/Knowmore/PrivacyPolicy",
    "/Knowmore/TermsAndConditions",
    "/Knowmore/RefundPolicy",
    "/Knowmore/CancellationPolicy",
    "/Knowmore/ShippingAndDelivery",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : 0.8,
  }));
}
