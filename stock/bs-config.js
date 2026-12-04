module.exports = {
  // 关掉 browser-sync 的多端同步：一旦有标签页被旧代码跳到 about:blank，
  // 它会把地址同步给所有连接到同一 socket 的标签页/浏览器，导致新开的页也跟着空白。
  ghostMode: false,
};
