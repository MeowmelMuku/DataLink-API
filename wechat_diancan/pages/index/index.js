var app = getApp();

Page({
    data: {
      shopInfo: {
        name: "钓鱼台国宾馆"
      },
      adList: [],
      keyWord:""
    },
    //定义onload
    onLoad(){
      var that=this;
      wx.request({
        url: 'http://47.110.41.163:8081/wx/getAllAd',
        success(res){
          console.log(res)
          var adList = that.data.adList;
          var adGroup = res.data.data;
            //遍历结果
            for(var i=0;i<adGroup.length;i++){
              adList.push(adGroup[i]);
            }
            that.setData({
              adList:adList
            })
        }
      })
    },
    onSwiperChange: function(e) {
      this.setData({
        currentAdIndex: e.detail.current
      });
    },
    gerKeyWord(e){
      console.log(e);
      var keyWord = e.detail.value;
      this.setData({
        keyWord:keyWord
      })
    },
    handleToSearch(){
      if(!app.globalData.isLogin)return
      //跳转到menu
      wx.navigateTo({
        url: '/pages/menu/menu?kw='+this.data.keyWord,
      })
    },
    //定义方法实现扫码
    scanCode()
    {
      if(!app.globalData.isLogin){
        wx.showToast({
          title: '未登录',
          icon:"error"
        })
        return
      }
      //微信小程序中有很多方法
      //wx.scanCode()
      wx.scanCode({
          //res是扫码的结果
          success(res){
            //
            var tableId=res.result.split("|")[2];
            wx.setStorage({
              key:"tableId",
              data:tableId
            })
            //扫码成功后跳转到点餐页面
            wx.navigateTo({
              url: '/pages/menu/menu',
            })
          },
          //扫码失败
          fail(){
            wx.showToast({
              title: '用户取消',
              icon:"none"
            })
          }
        }
      )
    },
    dessert(){
      wx.navigateTo({
        url: '/pages/dessert/dessert',
      })
    },
    special(){
        wx.navigateTo({
          url: '/pages/special/special',
        })
    },
    handleToCoupon(){
      wx.navigateTo({
        url: '/pages/coupon/coupon',
      })
    },
    drink(){
      wx.navigateTo({
        url: '/pages/drink/drink',
      })
  }    
})