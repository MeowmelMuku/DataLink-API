var app = getApp();

Page({
  data: {
    points: 0,  // 用户当前积分
    products: [],
    selectedProduct: null
  },
  refeshGood(){
    var that= this;
    wx.request({
      url: 'http://47.110.41.163:8081/wx/getAllShop',
      success(res){
        console.log(res)
        var products = that.data.products;
        var good = res.data.data;
          //遍历结果
          for(var i=0;i<good.length;i++){
            products.push(good[i]);
          }
          that.setData({
            products:products
          })
      }
    })
  },
  updataPoint(){
    var that= this;
      wx.request({
        url: 'http://47.110.41.163:8081/wx/getUserInfo',
        data:{
          openid :app.globalData.openid
        },
        success(result){
          console.log(result)
          setTimeout(()=>{
            app.globalData.isLogin = true;
            wx.hideLoading();
            that.setData({
                points : result.data.data.points,
            })
          },1000)
        }
      })
  },
  // 兑换商品
  exchangeProduct(e) {
    const productId = e.currentTarget.dataset.id;
    const product = this.data.products.find(p => p.id === productId);
    
    if (this.data.userPoints < product.points) {
      wx.showToast({ title: '积分不足', icon: 'error' });
      return;
    }
    
    if (product.stock <= 0) {
      wx.showToast({ title: '库存不足', icon: 'error' });
      return;
    }
    // 模拟兑换操作
    wx.showModal({
      title: '确认兑换',
      content: `确定要兑换【${product.name}】吗？`,
      success: (res) => {
        if (res.confirm) {
          wx.request({
            url: 'http://47.110.41.163:8081/wx/buy',
            data:{
              id:product.id,
              openid:app.globalData.openid
            },
            success(res){
              wx.showToast({ 
                title: res.data.message,
                duration: 2000,
              });
              this.updataPoint()
              this.refeshGood()
            }
          })
        }
      }
    });
  },
  onLoad(){
    this.updataPoint()
    this.refeshGood()
  }
});