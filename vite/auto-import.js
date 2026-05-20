// import autoImport from 'unplugin-auto-import/vite'

// export default function createAutoImport() {
//   return autoImport({
//     imports: [
//       'vue',
//       'vue-router',
//       'pinia'
//     ],
//     // dts: "src/auto-import.d.ts"
//   })
// }

import autoImport from 'unplugin-auto-import/vite'

export default function createAutoImport() {
  return autoImport({
    imports: [
      'vue',
      'pinia',
      'vue-router'
    ],
    include: [
      /\.js$/,
      /\.vue$/
    ],
    dts: false
  })
}
