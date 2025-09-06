var app = getApp();

Page({

  /**
   * 页面的初始数据
   */
  data: {

    picList: [],
      
     tabs : [],
     //当前索引值
     activeIndex : 0,
     //左侧菜单栏的内容
     menu_list : [],
     //当前的导航栏对应索引值
     curNav : 0,
     //定义右侧的商品的数据
     foodList : [],
     //定义全局变量
     tableid : 0,
     keyWord : null,
     //定义一个购物车数组
     cartList : [],
     totalPrice:0,
     totalCount:0,
     result:"",
     pid:0
  },
  





//点击切换菜单
changeRightMenu(e){
    //获取选中的索引
    var index=e.target.dataset.id
    this.setData({
        curNav:index
    })
    this.setData({
        foodList:this.data.result[index].foods
    })


},
  // 获取饮品菜单
  getpic3list: function() {
    const that = this;
    const requests = [];
    
    // 创建4个请求（对应pid 1-4）
    for (let i = 1; i <= 4; i++) {
      requests.push(new Promise((resolve) => {
        wx.request({
          url: 'http://47.110.41.163:8081/wx/getpic3',
          data: { pid: i },
          success: (res) => {
            // 使用动态键名更新数组
            that.setData({
              [`picList[${i-1}]`]: res.data
            });
            resolve();
          }
        });
      }));
    }
    
    Promise.all(requests).then(() => {
      console.log('最终数据:', this.data.picList);
    });
  },


  /**
   * 生命周期函数--监听页面加载
   * options参数的主要作用：就是获取从其他页面传递过来的参数
   */
  onLoad(options) {
    this.getpic3list();
   
    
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