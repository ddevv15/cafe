const PAGE_ROUTES = {
  Home: "/",
  Menu: "/menu",
  Reservations: "/reservations",
  Gallery: "/gallery",
  About: "/about",
  Location: "/location",
};

export function createPageUrl(pageName) {
  return PAGE_ROUTES[pageName] || "/";
}




