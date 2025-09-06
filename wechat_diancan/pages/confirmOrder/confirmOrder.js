// pages/confirmOrder/confirmOrder.js

var app = getApp();

Page({

  /**
   * 页面的初始数据
   */
  data: {
     maskFlag : true,
     //定义支付方式的数组
     paymentMethods: [
        { value: 'balance', name: '余额支付', icon: '/assets/icons/balance.png', checked: true },
        { value: 'wechat', name: '微信支付', icon: '/assets/icons/wechat.png' },
        { value: 'alipay', name: '支付宝', icon: '/assets/icons/alipay.png' }
     ],
     tableId:0,
     totalPrice:0,
     totalCount:0,
     cartList:[],
     diner_num:0,
     remark:"",
     availableCoupons:[],
     //被选中的优惠券
     selectedCoupon:"",
     //支付方式
     selectedPayment:""
  },
  //定义桌子号变量
  getDinnerNUM(e){
      //获取用餐人数
      var dinerNum=e.target.dataset.num
      //赋值
      this.setData({
          diner_num:dinerNum
      })

  },
  handleToDinerNum(e){
      //获取文本
      var dinerNum=e.detail.value;
      this.setData({
          diner_num:dinerNum
      })

  },
  handleToRemark(e){
      var remark=e.detail.value;
      this.setData({
          remark:remark

      })

  },
  handleToSelectedCoupon(e){
      var selectedIndex=e.detail.value
      var availableCoupons=this.data.availableCoupons;
      this.setData({
      selectedCoupon: availableCoupons[selectedIndex]
      })
      var selectedCoupon=this.data.selectedCoupon;
      if(this.data.totalPrice<selectedCoupon.ccondition){
          //未达到门槛
          wx.showToast({
            title: `不满足使用条件（满${selectedCoupon.ccondition}减${selectedCoupon.cvalue}）`,
            icon:'none',
            duration:2000
          })
          this.setData({selectedCoupon:""})

      }else{
          //可使用

      }
   


  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
      var that=this;
      //获取桌子号缓存
      wx.getStorage({
          key:"tableId",
          success(res){
              that.setData({
                  tableId:res.data

              })
          }
      })
      //获取购物车缓存
      wx.getStorage({
        key:"cartList",
        success(res){
            that.setData({
                cartList:res.data

            })
        }
    })
      //总金额总件数缓存
      wx.getStorage({
        key:"totalPrice",
        success(res){
            that.setData({
                totalPrice:res.data

            })
        }
    })
    wx.getStorage({
        key:"totalCount",
        success(res){
            that.setData({
                totalCount:res.data

            })
        }
    })

    //加载我的可用优惠券
    wx.request({
      url: 'http://47.110.41.163:8081/wx/getAvailableCoupon',
      data:{
         openid: app.globalData.openid},
         success(result){
            
             var availableCoupon=that.data.availableCoupons;
             for(var i=0;i<result.data.data.length;i++)
             {
                availableCoupon.push(result.data.data[i].coupon)
             }
             
             that.setData({
                 availableCoupons:availableCoupon
             })
         }
    });
    this.setData({
        selectedPayment:this.data.paymentMethods[0].value
    })
  },

  //打开支付方式弹窗
  choosePayWay: function() {
    this.setData({
      maskFlag: false,
    });
  },
  // 支付方式关闭方法
  closePayWay: function() {
    this.setData({
      maskFlag: true
    });
  },

  // 选择支付方式
  selectPaymentMethod(e) {
    this.setData({
      selectedPayment: e.detail.value,
      paymentMethods: this.data.paymentMethods.map(item => ({
        ...item,
        checked: item.value === e.detail.value
      }))
    });
  },
  submitOrder(){
    wx.showLoading({
      title: '正在支付中...',
      mask:true
    })
    //我们先准备一下所需的参数--orders表中所需的参数
    var tableId = this.data.tableId;
    //判断是否选择了优惠券
    var totalPrice = 0;
    var couid=0;
    if(this.data.selectedCoupon == ""){
      //说明没有选择优惠券
      totalPrice = this.data.totalPrice;
      couid=-1;
    }else{
      totalPrice = this.data.totalPrice - this.data.selectedCoupon.cvalue;
      couid=this.data.selectedCoupon.id;
    }
    var openid = app.globalData.openid;
    var payway = this.data.selectedPayment;
    var eatNumber = this.data.diner_num;
    var remark = this.data.remark;
    //detail表中 的中数据稍后再准备
    //获取购物车对象
    var cartList = this.data.cartList;
    //定义一个空数组用来接收购物车中的详情信息
    var goodsArr = [];
    //遍历购物车数组
    for(var i = 0;i<cartList.length;i++){
        var goods = new Object();
        goods.foodName = cartList[i].name;
        goods.foodQuantity = cartList[i].quantity;
        goods.price = cartList[i].price;
        goods.foodIcon = cartList[i].icon
        //将封装好的detail详情存入我们的goodsArr数组中
        goodsArr.push(goods);
    }
    //将我们上述的goodArr数组转换成字符串并传递到后端
    var orderDetail = JSON.stringify(goodsArr);
    //往后端发送请求
    wx.request({
      url: 'http://47.110.41.163:8081/wx/createOrder',
      data:{
         tableId : tableId,
         totalPrice : totalPrice,
         openid : openid,
         payway: payway,
         eatNumber :eatNumber,
         remark :remark,
         couid:couid,
         orderDetail :orderDetail  //这一步是将订单详情传递到后端
      },
      success(result){
         setTimeout(()=>{
           wx.hideLoading();
           wx.showToast({
             title: result.data.message,
             icon:'none',
             duration:1500
           })
         },1500)
         setTimeout(()=>{
           //记得清空各种缓存
           //清空桌子号的缓存
           wx.setStorage({
             key : "tableId",
             data : ""
           })
           //清空购物车缓存
           wx.setStorage({
             key : "cartList",
             data : ""
           })
           //清空totalPrice缓存
           wx.setStorage({
             key : "totalPrice",
             data : 0
           })
           //清空totalCount缓存
           wx.setStorage({
             key : "totalCount",
             data : 0
           })
           //跳转到首页去
           wx.switchTab({
             url: '/pages/index/index',
           })
         },3000)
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
   */
  onShow() {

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

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage() {

  }
})