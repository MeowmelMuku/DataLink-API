layui.use(['layer'],function () {
    var layer = layui.layer;
});

$(function () {
    // 页面初始化生成验证码
    window.onload = createCode('#loginCode');
    // 验证码切换
    $('#loginCode').click(function () {
        createCode('#loginCode');
    });
    // 登陆事件
    $('#loginBtn').click(function () {
        login();
    });
    //找回密码事件
    $('#loginFind').click(function () {
        loginFind();
    });
    // 验证密保问题
    $('#findBtn').click(function () {
        find();
    });
    // 重新登录
    $('#returnLogin').click(function () {
        returnLogin();
    })
});

// 生成验证码
function createCode(codeID) {
    var code = "";
    // 验证码长度
    var codeLength = 4;
    // 验证码dom元素
    var checkCode = $(codeID);
    // 验证码随机数
    var random = [0,1,2,3,4,5,6,7,8,9,'A','B','C','D','E','F','G','H','I','J','K','L','M','N','O','P','Q','R',
        'S','T','U','V','W','X','Y','Z'];
    for (var i = 0;i < codeLength; i++){
        // 随机数索引
        var index = Math.floor(Math.random()*36);
        code += random[index];
    }
    // 将生成的随机验证码赋值
    checkCode.val(code);
}
// 校验验证码、用户名、密码
function validateCode(inputID,codeID) {
    var inputCode = $(inputID).val().toUpperCase();
    var cardCode = $(codeID).val();
    var loginUsername = $('#loginUsername').val();
    var loginPassword = $('#loginPassword').val();
    if ($.trim(loginUsername) == '' || $.trim(loginUsername).length<=0){
        layer.alert("用户名不能为空");
        return false;
    }
    if ($.trim(loginPassword) == '' || $.trim(loginPassword).length<=0){
        layer.alert("密码不能为空");
        return false;
    }
    if (inputCode.length<=0){
        layer.alert("验证码不能为空");
        return false;
    }
    if (inputCode != cardCode){
        layer.alert("请输入正确验证码");
        return false;
    }
    return true;
}
// 登录流程
function login() {
    if (!validateCode('#loginCard','#loginCode')){
        //阻断提示
    }else {
        var loginUsername = $('#loginUsername').val();
        var loginPassword = $('#loginPassword').val();
        var user = {};
        user.username = loginUsername;
        user.password = loginPassword;
        var loginLoadIndex = layer.load(2);
        $('#loginBtn').val("正在登录...");
        //发送异步请求
        $.ajax({
            type:'POST',
            url:'/login',
            data:JSON.stringify(user),
            contentType:'application/json',
            success:function (data) {
                if(data.data.code == 200) {
                    layer.alert(data.data.message + "两秒后跳转到主页");
                    localStorage.setItem('admin',data.data.data.username);
                    setTimeout(function(){location.href="/index.html";}, 2000);
                } else {
                    layer.alert(data.data.message);
                    layer.close(loginLoadIndex);
                    $('#loginBtn').val("登录");
                }
            },
            error:function () {
                layer.close(loginLoadIndex);
                $('#loginBtn').val("登录");
            }
        });
    }

}

// 找回密码
function loginFind() {
    var username = $('#loginUsername').val();
    if ($.trim(username) == '' || $.trim(username).length<=0){
        layer.alert("用户名不能为空");
        return false;
    } else {
        //发送异步请求，根据用户名查询用户
        $.ajax({
            type: 'GET',
            url: '/findSecurityQuestion/' + username,
            contentType:'application/json',
            success:function (data) {
                if(data.data) {
                    $('#loginDiv')[0].style.display="none"
                    $('#findLoginDiv')[0].style.display="inline";
                    $('#findUsername').val(username);
                    $('#findQuestion').val(data.data)
                } else {
                    layer.alert("该用户不存在");
                }
            },
            error:function () {
                alert("系统异常");
            }
        })
    }
}
// 验证密保问题
function find() {
    var securityAnswer = $('#findAnswer').val();
    var username = $('#findUsername').val();
    var securityQuestion = $('#findQuestion').val();
    if ($.trim(securityAnswer) == '' || $.trim(securityAnswer).length<=0){
        layer.alert("答案不能为空");
        return false;
    } else {
        var fd = new FormData();
        fd.append("username", username);
        fd.append("securityQuestion", securityQuestion);
        fd.append("securityAnswer", securityAnswer);
        $.ajax({
            url: '/findPassword',
            type:"put",
            data: fd,
            cache: false,
            processData: false,//不处理发送的数据
            contentType: false,//不设置请求头
            success:function (data) {
                if(data.data) {
                    layer.alert("您的密码为:" + data.data.password);
                } else {
                    layer.alert("密保答案错误，请重新输入");
                }
            },
            error:function () {
                layer.alert("找回密码失败");
            }
        })
    }
}
// 重新登录
function returnLogin() {
    $('#loginDiv')[0].style.display="inline"
    $('#findLoginDiv')[0].style.display="none";
}