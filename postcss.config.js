import pxToViewport from 'postcss-px-to-viewport-8-plugin';
import autoprefixer from 'autoprefixer';

export default {
  plugins: [
    pxToViewport({
      // 设计稿宽度，通常为 375px (iPhone SE) 或 390px (iPhone 12)
      viewportWidth: 375,
      // 设计稿高度，一般可以不指定
      viewportHeight: 667,
      // 转换的单位，默认为vw
      unitToConvert: 'px',
      // 转换后的单位
      viewportUnit: 'vw',
      // 字体转换后的单位
      fontViewportUnit: 'vw',
      // 需要转换的CSS选择器，'*'表示所有
      selectorBlackList: ['.ignore', '.hairlines'],
      // 小于该值的px不转换
      minPixelValue: 1,
      // 是否在媒体查询中转换px
      mediaQuery: false,
      // 是否转换在内联样式中的px
      replace: true,
      // 忽略某些文件夹下的文件或特定文件
      exclude: [/node_modules/],
      // 是否处理内联样式中的px
      include: undefined,
      // 是否给vw添加横屏时的兼容代码，你可以设置 landscape: true 来追加 `@media (orientation: landscape)` 兼容代码
      landscape: false,
      // 横屏时使用的单位
      landscapeUnit: 'vw',
      // 横屏时使用的视口宽度
      landscapeWidth: 568
    }),
    // Autoprefixer 插件
    autoprefixer()
  ]
};