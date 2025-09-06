// pages/coupon/coupon.js

var app = getApp();

Page({
    data: {
      isLoading: true,
      couponList: []
    },
  
    onLoad() {
      var that=this;
      setTimeout(()=>{
        wx.request({
          url: 'http://47.110.41.163:8081/wx/getAllCoupon',
          success(result){
            console.log(result)
            that.setData({
              couponList:result.data.data,
              isLoading:false//不要继续加载显示效果
            })
          }
        })
      },1000)
      
    },
  
    
    // 领取优惠券
    handleGetCoupon(e) {
      //领取优惠劵之前判断用户是否登录
      var isLogin=app.globalData.isLogin
      if(isLogin==false){
        //未登录
        wx.showToast({
          title: '还未登录',
          icon:'none',
          duration:2000
        })
        //跳转到我的页面
        setTimeout(()=>{
          wx.showLoading({
            title: "跳转中",
            mask:true
          })
        },2200)
        setTimeout(()=>{
          wx.switchTab({
            url: '/pages/profile/profile',
          })
        },3000)
        return;//终止下面代码
      }
      //获取我们领取的优惠券所对应的id值
      const couponId = e.currentTarget.dataset.id
      //查询优惠券数组中我们到底领取的是哪一张优惠券所对应的索引
      const couponIndex = this.data.couponList.findIndex(item => item.id === couponId)
      //判断如果等于-1 则程序不会继续向下执行
      if (couponIndex === -1) return
      
      // 如果不等于 -1----显示加载中
      wx.showLoading({
        title: '领取中...',
        mask: true
      })
      
      // 模拟API请求
      setTimeout(() => {

        //将领取到的优惠券数据插入到mycoupon表中
        wx.request({
          url: 'http://47.110.41.163:8081/wx/receiveCoupon',
          data:{
              openid:app.globalData.openid,//用户的openid
              couid:couponId  //领取的优惠券的id
          },
          success(result){
            wx.hideLoading();//隐藏领取中的效果
            wx.showToast({
              title: result.data.message,//显示具体的领取结果
              icon: 'none',
              duration: 1500
            })
          }
        })
      }, 1000)
    },
  
    // 下拉刷新
    onPullDownRefresh() {
      this.setData({ isLoading: true })
      this.loadCouponData()
      setTimeout(() => {
        wx.stopPullDownRefresh()
      }, 1500)
    }
  })