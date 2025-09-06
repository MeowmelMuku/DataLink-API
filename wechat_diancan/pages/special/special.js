var app = getApp();

Page({

  /**
   * 页面的初始数据
   */
  data: {
      pic1:'',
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
     result:""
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
  getSpecialMenu() {
    wx.request({
      url: 'http://47.110.41.163:8081/wx/getSpecialMenu',
      method: 'GET',
      success: (res) => {
          console.log(res)
      
        if (res.data.code === 200 && res.data.data && res.data.data.length > 0) {
          const formattedList = res.data.data.map(item => ({
            ...item,
            quantity: 0
          }));
          this.setData({ foodList: formattedList });
          wx.showToast({ title: '加载成功', icon: 'success' });
        } else {
          wx.showToast({ title: '暂无特色菜数据', icon: 'none' });
        }
      },
      fail: (err) => {
        console.error('请求失败:', err);
        wx.showToast({ title: '网络错误', icon: 'none' });
      }
    });
  },
getpic(){
    var that=this;
    wx.request({
      url: 'http://47.110.41.163:8081/wx/getpic',
      success(result){

          that.setData({
             pic1:result.data
          })
      
      }
    })

},

    



  /**
   * 生命周期函数--监听页面加载
   * options参数的主要作用：就是获取从其他页面传递过来的参数
   */
  onLoad(options) {
      this.getpic();
      this.getSpecialMenu();
    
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