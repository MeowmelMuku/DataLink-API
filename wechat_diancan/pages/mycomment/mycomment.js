// pages/my-comments/my-comments.js

var app = getApp();

Page({
    data: {
      //定义一个评论的数组变量,用来接收评论数据
      commentList:[],
      //定义一个变量用于显示我们的评论内容,默认不让其显示出来
      isShowing:false
    },
    deleteComment(e){
        var that=this;
        var commentId=e.currentTarget.dataset.id;
        wx.showLoading({
          title: '数据删除中',
          mask:true
        })
        wx.request({
          url: 'http://47.110.41.163:8081/wx/deleteComment',
          data:{
              commentId:commentId,
              openid:app.globalData.openid
          },
          success(res)
          {
              setTimeout(()=>{
                  wx.hideLoading();
                  wx.showToast({
                    title: res.data.message,
                    icon:'none',
                    duration:1500
                  })
                  //更新页面--重新查询数据库
                  that.getMyComment();
              },1000)
          }
        })
    },
  //加载评论
  getMyComment(){
      var that = this;
      //往后端发送请求来获取当前用户的所有评论数据
      wx.request({
        url: 'http://47.110.41.163:8081/wx/getAllComment',
        data:{
            openid:app.globalData.openid
        },
        success(result){
          console.log(result)
          setTimeout(()=>{
              //隐藏加载中的效果
              wx.hideLoading();
              
              that.setData({
                  commentList:result.data.data,
                  isShowing:true
              })
          },1000)
        }
      })
  },
  // 模拟加载数据---页面一加载进来我们就需要获取用户的所有评论数据
    onLoad() {
        wx.showLoading({
            title:'数据加载中...',
            mask: true 
        })
        //调用
        this.getMyComment();
    }
  })