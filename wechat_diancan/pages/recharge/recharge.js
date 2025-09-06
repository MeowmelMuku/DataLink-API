var app = getApp();

Page({
    data: {
      //充值金额
      amounts: [500.00, 2500.00, 10000.00, 5000.00,25000.00,1000000.00],
      //选择的索引
      selectedIndex: 0
    },
  
    selectAmount(e) {
      this.setData({
        selectedIndex: e.currentTarget.dataset.index
      })
    },

    //实现充值
    rechargeBalance(){
      var balance=this.data.amounts[this.data.selectedIndex]
      //需要数据库操作修改
      wx.showLoading({
        title: '正在充值',
        //遮罩
        mask:true
      })
      //将充值的金额更新到余额中
      wx.request({
        url: 'http://47.110.41.163:8081/wx/recharge',
        data:{
          money:balance,
          openid:app.globalData.openid
        },
        success(result){
          console.log(result)
          //等待两秒后成功，跳转出 (2000ms)
          setTimeout(()=>{
            wx.showToast({
              title: result.data.message,
              icon:"none"
            })
          },2000)
          //显示充值成功1500跳转出
          setTimeout(()=>{
            wx.navigateBack()
          },3500)
        }
      })
    }
  })