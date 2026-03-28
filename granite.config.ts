import { defineConfig } from '@apps-in-toss/web-framework/config';

export default defineConfig({
  appName: 'baby-pass',
  brand: {
    displayName: 'baby-pass', // 화면에 노출될 앱의 한글 이름으로 바꿔주세요.
    primaryColor: '#3182F6', // 화면에 노출될 앱의 기본 색상으로 바꿔주세요.
    icon: 'https://static.toss.im/appsintoss/8535/3c496629-768e-46d1-86a9-1369027adabd.png', // 화면에 노출될 앱의 아이콘 이미지 주소로 바꿔주세요.
  },
  web: {
    // host: '175.212.220.121',
    host: 'localhost',
    port: 5173,
    commands: {
      dev: 'vite',
      // dev: 'vite --host',
      build: 'vite build',
    },
  },
  permissions: [],
  outdir: 'dist',
});
