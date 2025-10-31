const webpack = require("webpack");

module.exports = function override(config, env) {
  config.resolve.fallback = {
    fs: false,
    net: false,
    tls: false,
    child_process: false,
    worker_threads: false,
    path: require.resolve("path-browserify"),
    stream: require.resolve("stream-browserify"),
    buffer: require.resolve("buffer/"),
    url: require.resolve("url/"),
    process: require.resolve("process/browser.js"),
  };

  config.plugins.push(
    new webpack.ProvidePlugin({
      process: "process/browser.js",
      Buffer: ["buffer", "Buffer"],
    })
  );

  return config;
};
