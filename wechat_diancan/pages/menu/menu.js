var app = getApp();

Page({

  /**
   * 页面的初始数据
   */
  data: {
     tabs : ["今日菜单"],
     //表示当前被选中的菜单分类的索引值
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
     //定义总金额
     totalPrice : 0,
     //定义总数量
     totalCount :0,
     //定义一个变量用来接收结果
     result : "",
     //定义弹出搜索框的初始值
     isShowSearch : false,
     //定义一个变量用来接收关键字
     keyWord : "",

     showPanel: false, // 控制面板显示
  },


  //上拉购物车弹窗
  pullupMenu() {
      //将购物车cartlist的数据，totalprice，totalcount数据缓存起来
      wx.setStorage({
        key : "cartList",
        data : this.data.cartList
    })
    wx.setStorage({
      key : "totalPrice",
      data : this.data.totalPrice
  })
  wx.setStorage({
      key : "totalCount",
      data : this.data.totalCount
  })
    this.setData({
        showPanel: true
  });
  },

  ShowMenu(){
    var that = this;
            //获取购物车的缓存
            wx.getStorage({
                key :"cartList",
                success(res){
                    that.setData({
                        cartList : res.data
                    })
                }
            })
              //获取总金额的缓存
              wx.getStorage({
                key :"totalPrice",
                success(res){
                    that.setData({
                        totalPrice : res.data
                    })
                }
            })
              //获取总件数的缓存
              wx.getStorage({
                key :"totalCount",
                success(res){
                    that.setData({
                        totalCount : res.data
                    })
                }
            })
  },

  //下拉购物车弹窗
  pulldownMenu(){
    this.setData({
        showPanel: false
      });
},



  //定义搜索框搜索菜品
  handleToSearch(){
      //更改弹框的搜索框的状态
      this.setData({
        isShowSearch : true
      })
  },

  //定义取消搜索
  cancelSearch(){
    this.setData({
        isShowSearch:false
      })
  },

  //定义提交搜搜内容
  submitSearch(){
    wx.navigateTo({
        url: '/pages/menu/menu?kw='+this.data.keyWord,
      })
  },
  
  //获取搜索框中的文字
  getKeyWord(e){
    //获取输入的关键字
    var keyWord = e.detail.value;
    //将获取到的关键字赋值给data区域
    this.setData({
        keyWord : keyWord
    })
},

  //定义方法实现点击切换菜单
  changeRightMenu(e){
      //获取到底选中哪一个索引
      var index =e.target.dataset.id
      //将这个值赋值给this
      this.setData({
          curNav : index
      })
      //根据点击的不同菜单分类，来获取不同菜单
      this.setData({
          foodList : this.data.result[index].foods
      })
  },
  //加号 addCount
  addCount(e){
      //获取到的加入的四哪一道菜对应的索引
      var index = e.target.dataset.index;
      //添加菜的原理是设置quantity的值+1
      var foodList = this.data.foodList ;
      //根据获取到的索引来设置quantity的值+1
      foodList[index].quantity += 1;
      //重新进行赋值
      this.setData({
          foodList : foodList
      })
      //总金额totalprice = totalprice + price
      var totalMoney = this.data.totalPrice;
      var totalCount = this.data.totalCount;
      //上述已经拿到了选中菜品对应的索引值index
      totalMoney = foodList[index].price + totalMoney;
      totalCount = totalCount + 1;
      //赋值
      this.setData({
        totalCount : totalCount,
        totalPrice : totalMoney
      })
      /*点击加号的时候，还需要将选中的商品加入到购物车cartlist
      1.如果购物车之前没有这件商品，则添加该商品至购物车数组即可
      2.如果购物车有这件商品，只需要修改该商品的数量+1即可*/
      var cartList = this.data.cartList;
      //如何缺人购物车中之前是否已经添加过该商品
      //找一个唯一的检索条件，用来确认购物车数组中是否包含了这件商品
      //返回的结果是一个索引值，如果索引值为-1，说明未找到，如果索引值为其他值，则找到。
      var result = cartList.findIndex(item=>item.id == foodList[index].id)
      if(result == -1){
          //说明可以直接添加商品至购物车
          //push方法表示追加，将元素内容追加到数组的末尾
          //商品数据不可以直接添加到购物车数组中
          //需要将商品数组进行Json序列化处理
          cartList.push(JSON.parse(JSON.stringify(foodList[index])));
      }else{
          //说明只需要修改商品数量+1
          cartList[result].quantity += 1;
      }
  },
  minusCount(e){
       //获取到的加入的四哪一道菜对应的索引
       var index = e.target.dataset.index;
       //添加菜的原理是设置quantity的值-1
       var foodList = this.data.foodList ;
       //根据获取到的索引来设置quantity的值-1
       foodList[index].quantity -= 1;
       //重新进行赋值
       this.setData({
           foodList : foodList
       })
       var totalMoney = this.data.totalPrice;
      var totalCount = this.data.totalCount;
      //上述已经拿到了选中菜品对应的索引值index
      totalMoney = totalMoney - foodList[index].price;
      totalCount = totalCount - 1;
      //赋值
      this.setData({
        totalCount : totalCount,
        totalPrice : totalMoney
      })
      /*1.如果购物车中该商品数量quantity=1，说明是最后一个该商品
      那么直接将商品从购物车数组中删除
      2.如果购物车中该商品的数量quantity>1，则不是最后一个商品
      那么直接将该商品在购物车中的数量-1
      */
     var cartList = this.data.cartList;
     //更具商品的id去查询购物车中是否有该商品
     var result = cartList.findIndex(item=>item.id == foodList[index].id);
     //判断数量
     if(cartList[result].quantity == 1){
         //说明这一次点击减号就会将该商品从购物车中移除
         //splice
         cartList.splice(result,1);
     }else{
         //-1即可
         cartList[result].quantity -= 1;
     }
  },

  //定义方法实现 选好了 跳转到提交订单页面
  handleToOrder(){
      //判断有没有点餐，如果没有点餐，给与提示
      //只有点餐了，跳转到提交订单页面
      //只需要去判断购物车中是否有数据即可
      var cartList = this.data.cartList;
      if(cartList.length==0){
          wx.showToast({
            title: '不点餐怎么付钱？',
            icon :'none'
          })
      }else{
          //将购物车cartlist的数据，totalprice，totalcount数据缓存起来
          wx.setStorage({
              key : "cartList",
              data : this.data.cartList
          })
          wx.setStorage({
            key : "totalPrice",
            data : this.data.totalPrice
        })
        wx.setStorage({
            key : "totalCount",
            data : this.data.totalCount
        })
          //准备提交订单，跳转到提交订单的页面去
          wx.navigateTo({
            url: '/pages/confirmOrder/confirmOrder',
          })

      }
  },
  /**
   * 生命周期函数--监听页面加载
   * options参数的主要作用：就是获取从其他页面传递过来的参数
   */
  onLoad(options) {
      //获取从index页面传递过来的参数kw
      var keyWord = options.kw;
      console.log(keyWord)

      var that = this;
      wx.showLoading({
          title : '数据加载中……',
          mask : true
      })
    //往后端发送请求获取所有的分类和菜
    wx.request({
      url: 'http://47.110.41.163:8081/wx/getAllCategory',
      data:{
          keyWord : keyWord  //将搜索的关键字传递到后端
      },
      success(result){
          console.log(result)
          //隐藏加载中的效果
          wx.hideLoading();
          //处理返回数据
          setTimeout(()=>{
              //获取data区域中menu_list和orderList
            var menu_list = that.data.menu_list;
              //获取返回的结果
            var categoryVo = result.data.data;
            //遍历结果
            for(var i = 0;i<categoryVo.length;i++){
                //取出分类存入menu_list
                menu_list.push({name:categoryVo[i].name});
            }
            //foodList只取索引0的结果
            //将存入的数据重新赋值给data区域
            that.setData({
                menu_list : menu_list,
                foodList : categoryVo[0].foods,
                result : categoryVo   //将查询的结果赋值个result
            })
          },1500)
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