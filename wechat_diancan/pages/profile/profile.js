var app = getApp();

Page({
    data: {
      //是定义变量的区域，可在页面中被使用
      //用来接收用户信息
      userInfo: {},
      //应从数据库获取
      balance: 0.00,
      points:0
    },
    aboutus(){
      wx.navigateTo({
        url: '/pages/aboutus/aboutus',
      })
  },
    //定义登录的方法 login
    login()
    {
      //定义某个变量接收this
      var that = this;
      //获取名字
      //获取头像
      wx.getUserProfile({
        desc: '模拟用户登录',
        //确认授权后执行
        //res:授权后得到的学习
        //登录成功后需要缓存用户信息，避免下次登录
        success(res)
        {
          wx.setStorage({
            key:"userInfo",
            data:res.userInfo
          })
          //修改全局变量
          app.globalData.isLogin=true;

          that.setData(
            {
              //将获取到的信息赋值给date区域的userInfo
              userInfo:res.userInfo,
              //修改isLogin
              isLogin:true
            }
          )
          //将用户信息注册到后端customer表
          wx.request({
            url: 'http://47.110.41.163:8081/wx/registerCustomer',
            data:{
              openid:app.globalData.openid,
              nickName:res.userInfo.nickName,
              avatarUrl:res.userInfo.avatarUrl,
              phoneNumber:'114514'
            },
            //成功的提示
            success(result){
              console.log(result)
              wx.showToast({
                title: result.data.message,
                icon:'success',
                duration:1500
              })
              //判断用户是注册还是登录
              if(result.data.code==200)
              {
                //登录
                that.setData({
                  balance:result.data.data.money,
                  points:result.data.data.points
                })
              }
            }
          })
        }
      })
    },
    //实现评论页面的跳转
    handleToComment()
    {
      if(!app.globalData.isLogin)
      {
        //未登录提示
        wx.showToast({
          title: '未登录',
          icon:'none'
        })
        return
      }  
      wx.navigateTo({
        url: '/pages/mycomment/mycomment',
      })
    },
    //实现优惠券页面的跳转
    handleToCoupon()
    {
      if(!app.globalData.isLogin)
      {
        //未登录提示
        wx.showToast({
          title: '未登录',
          icon:'none'
        })
        return
      }  
      wx.navigateTo({
        url: '/pages/mycoupon/mycoupon',
      })
    },
    handleToShop()
    {
      if(!app.globalData.isLogin)
      {
        //未登录提示
        wx.showToast({
          title: '未登录',
          icon:'none'
        })
        return
      }  
      wx.navigateTo({
        url: '/pages/shop/shop',
      })
    },
    handleToAbout()
    {
      if(!app.globalData.isLogin)
      {
        //未登录提示
        wx.showToast({
          title: '未登录',
          icon:'none'
        })
        return
      }  
      wx.navigateTo({
        url: '/pages/about/about',
      })
    },
    //实现联系客服
    handleToPhone()
    {
      wx.makePhoneCall({
        phoneNumber: '18888888888',
      })
    },
    //实现充值页面的跳转
    handleToRecharge()
    {
      //小程序中页面跳转有很多方法
      //调整到非table页面 wx.navigateTo
      //此处url表示跳转到哪个页面
      if(!app.globalData.isLogin)
      {
        //未登录提示
        wx.showToast({
          title: '未登录',
          icon:'none'
        })
        return
      }  
      //需要判断是否登录
      wx.navigateTo({
        url: '/pages/recharge/recharge',
      })
      //跳转到table页面
      /*
      wx.switchTab({
        url: 'url',
      })
      //跳转到上一次的页面
      wx.navigateBack()
      */
    },
    //获取用户详细
    getUserInfo(){
      var that= this;
      wx.request({
        url: 'http://47.110.41.163:8081/wx/getUserInfo',
        data:{
          openid :app.globalData.openid
        },
        success(result){
          console.log(result)
           if(result.data.data == null){
              wx.showToast({
                title: '请先完成登录',
                icon : 'none',
                duration :1500
              })
           }else{
              setTimeout(()=>{
                //设置全局变量isLogin为true
                app.globalData.isLogin = true;
                //隐藏加载中的效果
                wx.hideLoading();
                //更新balance的数据
                that.setData({
                   balance : result.data.data.money,
                   points : result.data.data.points,
                   isLogin :true,
                   userInfo : result.data.data
                })
             },1000)
           }
        }
      })
    },
    // 页面加载时检查登录状态
    //onload会在页面一加载进来就会执行的方法，但是只会执行一次
    onLoad() {
      this.getUserInfo()
   },
  
    //页面改变将会触发
    onShow(){
      var that=this;
      if(!app.globalData.isLogin){
        wx.showToast({
          title: '请先登录',
          icon:"error"
        })
        return
      }
      //触发更新余额
      wx.showToast({
        title: '加载中',
        mask:true
      }) 
      this.getUserInfo()
    }
  })