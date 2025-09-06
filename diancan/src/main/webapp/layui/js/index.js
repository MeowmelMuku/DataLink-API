layui.use('element', function(){
    var element = layui.element;
    element.init();
});

layui.use('form', function(){
    var form = layui.form;

    //自定义验证规则
    form.verify({
        username: function(value){
            if(value.length < 3){
                return '用户名长度不得小于3';
            }
        },
        pass: [
            /^[\S]{6,12}$/
            ,'密码必须6到12位，且不能出现空格'
        ],
        security: [
            /^[\u4e00-\u9fa5]{0,}$/
            ,'密保必须为中文'
        ]
    });

    //监听提交
    form.on('submit(updateAdminSubmit)', function(data){
        var fd = new FormData();
        fd.append("aid", aid);
        fd.append("username", data.field["changeUsernameInput"]);
        fd.append("password", data.field["changePasswordInput"]);
        fd.append("securityQuestion", data.field["changeSecurityQuestionInput"]);
        fd.append("securityAnswer", data.field["changeSecurityAnswerInput"]);
        $.ajax({
            type: 'put',
            data: fd,
            url: '/updateAdmin',
            processData: false,//不处理发送的数据
            contentType: false,//不设置请求头
            success:function (data) {
                if(data.data) {
                    layer.alert("修改资料成功");
                } else {
                    layer.alert("修改资料失败，该用户名已被占用！")
                }
            },
            error:function () {
                layer.alert("修改资料失败");
            }
        })
        return false;
    });
});

layui.use(['layer'],function () {
    var layer = layui.layer;
});

$(function () {
    window.onload = isLogin();
    window.onresize = changeFrameHeight();
    // 修改个人资料
    $('#changeInfo').click(function () {
        changeInfo();
    })
});

var foodsIframeSrc = "food/foodsIndex.html";
var foodCategorySrc = "food/foodCategory.html";
var ordersIframeSrc = "order/orderIndex.html";
var commentIframeSrc = "comment/comment.html";
var tableIframeSrc = "table/table.html";
var statisticsIframeSrc = "statistics/statistics.html";
var aid = undefined;
var socket;

//判断是否登录
function isLogin() {
    var admin = localStorage.getItem("admin");
    if(!admin) {
        alert("您还未登录，请先登录，即将跳转到登录页面");
        location.href = "../login/login.html";
    } else {
        $('#adminName').html(admin);
        //登录之后开启webSocket通信连接
        openSocket(admin);
    }
}

//开启连接
function openSocket(admin) {
    if(typeof(WebSocket) == "undefined") {
        console.log("您的浏览器不支持WebSocket");
    }else{
        if (!admin){
            alert("您还未登录，请先登录！");
            return;
        }
        console.log("您的浏览器支持WebSocket");
        //实现化WebSocket对象，指定要连接的服务器地址与端口  建立连接
        //等同于socket = new WebSocket("ws://localhost:8888/xxxx/xxxx");
        var socketUrl="http://localhost:8080/ws/"+admin;
        socketUrl=socketUrl.replace("https","ws").replace("http","ws");
        console.log(socketUrl);
        if(socket!=null){
            socket.close();
            socket=null;
        }
        socket = new WebSocket(socketUrl);
        //打开事件
        socket.onopen = function() {
            console.log("webSocket已打开," + new Date());
        };
        //获得消息事件
        socket.onmessage = function(msg) {
            alert(msg.data);
            showOrders();
        };
        //关闭事件
        socket.onclose = function() {
            console.log("webSocket已关闭," + new Date());
        };
        //发生了错误事件
        socket.onerror = function() {
            console.log("websocket发生了错误," + new Date());
        }
    }
}

// 关闭连接
function closeSocket() {
    if (socket){
        WebSocket.CLOSED;
        console.log("webSocket已关闭," + new Date());
    }
}

//退出登录
function exitLogin() {
    //退出登录前关闭webSocket通信连接
    closeSocket();
    localStorage.removeItem("admin");
    layer.alert("退出成功，两秒后跳转到登录页面");
    setTimeout(function () {
        location.href = "../login/login.html"
    },2000);
}

//修改资料
function changeInfo() {
    $("#passwordVerifyInput").val("");
    layer.open({
        type: 1,
        title: "验证密码",
        content: $('#passwordVerifyDiv'),
        area: ['400px', '250px'],
        btn: ["取消", "确认密码"],
        btnAlign: 'c',
        yes: function(index, layero){
            layer.close(index);
        },
        btn2: function(index, layero){
            var password = $("#passwordVerifyInput").val();
            var adminName = localStorage.getItem("admin");
            if(password != null && password != '') {
                $.ajax({
                    type: 'GET',
                    url: '/verifyPassword/' + adminName + '/' + password,
                    contentType:'application/json',
                    success:function (data) {
                        if(data.data) {
                            if(data.data.code == 200) {
                                layer.confirm("验证成功",{
                                    btn: ['修改资料', '取消修改']
                                }, function () {
                                    layer.close(layer.index);
                                    updateAdminInfo(data.data.data);
                                }, function(){
                                    layer.close(index);
                                });
                            } else {
                                layer.alert(data.data);
                            }
                        } else {
                            layer.alert(data.data.message);
                        }
                    },
                    error:function () {
                        layer.alert("验证密码失败");
                    }
                })
            }
            layer.close(index);
        }
    });
}

function changeFrameHeight() {
    var ifm= document.getElementById("iframePage");
    ifm.height=document.documentElement.clientHeight;
}

//展示所有菜品页面
function showAllFoods() {
    $(window.parent.document).find("#iframePage").attr("src", foodsIframeSrc);
}

//展示菜品分类页面
function showFoodCategory() {
    $(window.parent.document).find("#iframePage").attr("src", foodCategorySrc);
}

//展示订单页面
function showOrders() {
    $(window.parent.document).find("#iframePage").attr("src", ordersIframeSrc);
}

//展示餐桌管理页面
function showTables() {
    $(window.parent.document).find("#iframePage").attr("src", tableIframeSrc);
}

//展示订单评论页面
function showComments() {
    $(window.parent.document).find("#iframePage").attr("src", commentIframeSrc);
}

//修改管理员个人资料
function updateAdminInfo(admin) {
    aid = admin.aid;
    $("#changeUsernameInput").val(admin.username);
    $("#changePasswordInput").val(admin.password);
    $("#changeSecurityQuestionInput").val(admin.securityQuestion);
    $("#changeSecurityAnswerInput").val(admin.securityAnswer);
    layer.open({
        type: 1,
        title: "修改个人资料",
        content: $('#updateInfoDiv'),
        area: ['500px', '350px'],
    });
}

//统计页面
function  showStatistics() {
    $(window.parent.document).find("#iframePage").attr("src", statisticsIframeSrc);
}