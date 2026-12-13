const CACHE_NAME = 'budgetly-pwa-v7';
const PRECACHE_URLS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./apple-touch-icon.png",
  "./icon-192.png",
  "./icon-512.png",
  "./favicon.png",
  "./app/static/js/web/AppEntry-1d2a8cc2dac4fad3f7d80b8b8c1b881f.js",
  "./assets/pkg/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/Ionicons.6148e7019854f3bde85b633cb88f3c25.ttf",
  "./assets/pkg/@expo-google-fonts/inter/400Regular/Inter_400Regular.51b6ad87261f18b6433ec52871ddfabc.ttf",
  "./assets/pkg/@expo-google-fonts/inter/600SemiBold/Inter_600SemiBold.a5f35888d2da465de352e0dcfaf33324.ttf",
  "./assets/pkg/@expo-google-fonts/inter/700Bold/Inter_700Bold.6e237de4f1f413afa2fcc45c77ac343a.ttf",
  "./assets/pkg/@expo-google-fonts/inter/900Black/Inter_900Black.bcec6eda9700a81ba92c483a2f2c02c1.ttf",
  "./assets/pkg/@expo-google-fonts/jetbrains-mono/400Regular/JetBrainsMono_400Regular.a0147b5ab9e4946e81879aef45313def.ttf",
  "./assets/pkg/@expo-google-fonts/jetbrains-mono/500Medium/JetBrainsMono_500Medium.9200bf1d80f2f4947b496a2e6ab2e224.ttf",
  "./assets/pkg/@expo-google-fonts/jetbrains-mono/700Bold/JetBrainsMono_700Bold.3aba5b9b33104e426ed11fe6b5789753.ttf",
  "./assets/pkg/@expo-google-fonts/jetbrains-mono/800ExtraBold/JetBrainsMono_800ExtraBold.49969685a0e949f34240ac994e4f6ac2.ttf",
  "./assets/pkg/@expo-google-fonts/nunito/400Regular/Nunito_400Regular.f04f0e9ff969fd52a75deade3a9761cd.ttf",
  "./assets/pkg/@expo-google-fonts/nunito/600SemiBold/Nunito_600SemiBold.b1364260246b29fd9393a1a071f3af61.ttf",
  "./assets/pkg/@expo-google-fonts/nunito/700Bold/Nunito_700Bold.c133c0b8cd169e7798d0cd239477cf32.ttf",
  "./assets/pkg/@expo-google-fonts/nunito/900Black/Nunito_900Black.3ffae19d12dc67269f5cdd8d7a0aaeaf.ttf",
  "./assets/pkg/@expo-google-fonts/playfair-display/400Regular/PlayfairDisplay_400Regular.9116faa12b7016e93277294c7a0735b6.ttf",
  "./assets/pkg/@expo-google-fonts/playfair-display/600SemiBold/PlayfairDisplay_600SemiBold.f0713720c230460d5430d96d46f5cd28.ttf",
  "./assets/pkg/@expo-google-fonts/playfair-display/700Bold/PlayfairDisplay_700Bold.f083d3d233c60977fde5d857afec24e8.ttf",
  "./assets/pkg/@expo-google-fonts/playfair-display/900Black/PlayfairDisplay_900Black.90bd8fc6f4db46013bb128526ae4014f.ttf",
  "./assets/pkg/@expo-google-fonts/space-grotesk/400Regular/SpaceGrotesk_400Regular.778bb9a271006ab9d103287699611325.ttf",
  "./assets/pkg/@expo-google-fonts/space-grotesk/500Medium/SpaceGrotesk_500Medium.518133df6fcaf4237f97187e2ea1019e.ttf",
  "./assets/pkg/@expo-google-fonts/space-grotesk/700Bold/SpaceGrotesk_700Bold.52e5e29a7805a81bac01a170e45d103d.ttf"
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_URLS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request)
        .then((response) => {
          if (response && response.status === 200) {
            const clone = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          }
          return response;
        })
        .catch(() => {
          if (event.request.mode === 'navigate') {
            return caches.match('./index.html');
          }
          return new Response('', { status: 503, statusText: 'Offline' });
        });
    })
  );
});
