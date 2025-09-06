// pages/coupon/coupon.js

var app = getApp();

Page({
    data: {
      couponList:[
      ],
      isLoading:true
    },
    getMyCoupon(){
        var that = this;
        //往后端发送请求来获取当前用户的所有评论数据
        wx.request({
          url: 'http://47.110.41.163:8081/wx/getMyCoupon',
          data:{
              openid:app.globalData.openid
          },
          success(result){
            console.log(result)
             setTimeout(()=>{
                 //隐藏加载中的效果
                 wx.hideLoading();
                 that.setData({
                     couponList:result.data.data,
                 })
             },1000)
          }
        })
    
    },
    onLoad() {
        setTimeout(()=>{this.setData({isLoading:false})
        this.getMyCoupon();
    },1500)
    }
  })