const { defineConfig } = require('@vue/cli-service')
const webpack = require("webpack");
module.exports = defineConfig({
  devServer:{
    // 端口号的配置
		port:1024,
		// 配置代理，解决跨域问题
		proxy: {
		  '/api': {
			 target: 'http://127.0.0.1:8888',
			 changeOrigin: true,
			 pathRewrite: {
			   '^/api': '/api'
			 }
		  }
		}
	},
  transpileDependencies: true,
  lintOnSave: false,
  configureWebpack: {
    plugins: [
        new webpack.ProvidePlugin({
            $:"jquery",
            jQuery:"jquery",
            "windows.jQuery":"jquery"
        })
    ]
}
})

