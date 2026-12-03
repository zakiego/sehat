// Serves the static site, and sends the old cholesterol domain to its topic on the hub.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname === 'kolesterol.zakiego.com') {
      return Response.redirect('https://sehat.zakiego.com/kolesterol/', 301);
    }
    return env.ASSETS.fetch(request);
  },
};
