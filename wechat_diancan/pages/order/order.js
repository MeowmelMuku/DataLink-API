var app = getApp();

Page({
  /**
   * 页面的初始数据
   */
  data: {
     //导航栏的四个分类
     navbar : ["待支付","待上餐","已取消","待评论","已完成"],
     //定义一个变量用来表示当前切换到导航栏的索引为止
     currentIndex : 0,
     //支付弹窗
     maskFlag:true,
     //定义变量表示支付方式
     payWayList:[
      { value: 'balance', name: '余额支付'},
      { value: 'wechat', name: '微信支付'},
      { value: 'alipay', name: '支付宝'}
     ],
     //定义变量接收订单数据
     orderList:[
     ],
     //定义标记表示用户是否登录
     isLogin:false,

     animation:"",
     animationData:"",

     //标记某订单的合计金额
     totalPrice:0,

     //定义变量表示订单的状态
     status:0,

     //定义变量控制评论框
     isShowComment:false,

     //用于接收评论内容
     comment:"",
     //定义变量表示评分
     rating:0,

     orderId:0,
     tableId:0,
     nickname:"",
  },
  goComment(e){
    var that=this;
    wx.getStorage({
      key:"uesrInfo",
      success(res){
          that.setData({
            nickname:res.data.nickName
          })
      }
    })
    this.setData({
      isShowComment:true,
      orderId:e.currentTarget.dataset.item.orderId,
      tableId:e.currentTarget.dataset.item.tableId,
    })
  },
  cancelComment(){
    this.setData({
      isShowComment:false
    })
  },
  getComment(e){
    //获取获取订单信息
    //获取评论内容
    var comment = e.detail.value;
    this.setData({
      comment:comment
    })
  },
  setRating(e){
    this.setData({
      rating:e.currentTarget.dataset.rating
    })        
  },
  submitComment(){
    var that=this;
    wx.showToast({
      title: '数据提交中',
      mask:true
    })
    wx.request({
      url: 'http://47.110.41.163:8081/wx/submitComment',
      data:{
        openid:app.globalData.openid,
        comment:that.data.comment,
        score:that.data.rating,
        orderId:that.data.orderId,
        tableId:that.data.tableId,
        nickname:that.data.nickname
      },
      success(result){
        console.log(result)
        setTimeout(()=>{
          wx.hideLoading();
          wx.showToast({
            title: result.data.message,
            icon:'none',
            duration:1500
          },2000)
          that.setData({
            isShowComment:false
          })
          //评价完成后重新加载页面数据
          that.getOrderByStatus();
        })
      }
    })
  },
  //切换订单状态
  changeOrderStatus(e){
    var index =e.target.dataset.idx;
    this.setData({
      currentIndex:index,
      status:index
    })
    //5种状态
    this.getOrderByStatus();
  },
  //提交订单
  submitOrder(e){
    var that = this;
    wx.showToast({
      title: '支付中，请稍后...',
      mask:true
    })
    wx.request({
      url: 'http://47.110.41.163:8081/wx/payOrder',
      data:{
        openid:app.globalData.openid,
        money:that.data.totalPrice,
        oid:that.data.orderId
      },
      success(res){
        console.log(res)
        setTimeout(()=>{
          wx.hideLoading(),
          wx.showToast({
            title: res.data.message,
            icon:'none',
            duration:1500
          })
          that.setData({
            maskFlag:true
          })
        },1500)
        setTimeout(()=>{
          that.getOrderByStatus();
        },3000)
      }
    })
  }, 
  navigateToLogin(){
    wx.switchTab({
      url: '/pages/profile/profile',
    })
  },
  cancelCheckComment(){
    this.setData({
        isCheckComment: false,  
        comment:""
      })
  },
 checkComment(e) {
    var that=this;
    const orderId = e.currentTarget.dataset.orderid;
    this.setData({
      isCheckComment: true,  
      currentOrderId: orderId
    })
    wx.request({
      url: 'http://47.110.41.163:8081/wx/checkComment',
      data:{
          orderId:orderId
      },
      success(res){
        console.log(res)
        wx.hideLoading(),
        that.setData({
          comment:res.data.data.comment,
          rating:res.data.data.score
        })
        that.setData({
          maskFlag:true
        })
      }
    })
  },
  cancleOrder(e){
    var that=this;
    console.log(e)
    //获取要取消的订单的ID
    var oid =e.target.dataset.orderid
    //将status改为2
    wx.showLoading({
      title: '取消中',
      mask:true
    })
    //向后端发送请求取消订单
    wx.request({
      url: 'http://47.110.41.163:8081/wx/cancelOrder',
      data:{
        oid:oid
      },
      success(res){    
        setTimeout(()=>{
        wx.showToast({
          title: res.data.message,
          icon:'none',
          duration:1500
        },2000)
      })
        that.getOrderByStatus();
      }
    })
  },
  //去支付
  //去支付
  clickGoPay(e){
    var oid = e.target.dataset.orderid;
    var totalPrice = e.target.dataset.totalprice;
    //修改支付弹窗maskFlag=false
    this.setData({
        maskFlag :false,
        totalPrice : totalPrice,
        orderId : oid
    })
    //动画效果
    // 支付方式打开动画
    var animation = wx.createAnimation({
        duration: 200,
        timingFunction: 'ease-in-out',
        delay: 0
      });
      this.animation = animation;
      animation.translate(0, -285).step();
      this.setData({
        animationData: this.animation.export(),
      });
      this.setData({
        maskFlag: false,
    });

  },
  closePayWay(){
    this.setData({
      maskFlag: true,
    })
  },
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
      //页面一加载进来就获取订单数据
      wx.showToast({
        title: '数据加载中.....',
        mask:true
      })
      this.getOrderByStatus();
  },
  //加载订单数据
  getOrderByStatus(){
    wx.showToast({
      title: '请求中....',
      mask:true
    })
    var that=this;
    console.log(that.data.status)
    wx.request({
      url: 'http://47.110.41.163:8081/wx/getOrderByStatus',
      data:{
        openid:app.globalData.openid,
        status:that.data.status
      },
      success(result){
        console.log(result)
        setTimeout(()=>{
          wx.hideLoading();
          that.setData({
            orderList:result.data.data//赋值
          })
        },2000)
      }
    })
  },
  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady() {

  },

  /**
   * 生命周期函数--监听页面显示
   * 只要页面加载一次就执行一次
   */
  onShow() {
    var isLogin =app.globalData.isLogin;
    this.setData({
      isLogin:isLogin
    })
  },

  /**
   * 生命周期函数--监听页面隐藏
   */
  onHide() {

  },

  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload() {

  },

  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh() {

  },

  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom() {

  },
  submitUpdateComment(){
    this.setData({
      isShowComment:true
    })
  },
  /**
   * 用户点击右上角分享
   */
  onShareAppMessage() {

  }
})