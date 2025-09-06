layui.use(['layer'],function () {
    var layer = layui.layer;
});

layui.use('form', function(){
    var form = layui.form;

    //监听提交
    form.on('submit(formDemo)', function(data){
        var fd = new FormData();
        fd.append("fid",data.field["updateFId"]);
        fd.append("fname",data.field["updateFName"]);
        fd.append("imgPath",data.field["updateImg"]);
        fd.append("intro",data.field["updateFIntro"]);
        fd.append("fkind",$('#updateFKind option:selected').text());
        fd.append("price",data.field["updateFPrice"]);
        fd.append("storage",data.field["updateFStorage"]);

        updateFood(fd);

        return false;
    });
});
$(function () {
    var url = decodeURI(window.location.href);
    var fid = url.split("?fid=")[1];
    window.onload = getAllCategory(fid);
});

var category = undefined;

// var file = undefined;

//获取所有的菜品种类
function getAllCategory(fid) {
    $.ajax({
        type: 'GET',
        url: '/food/allCategory',
        contentType:'application/json',
        success:function (data) {
            category = data.data;
            getUpdateFood(fid);
            console.log(category);
        },
        error:function () {
            layer.alert("获取菜品所有类别失败");
        }
    })
}

//获取要更新的菜品
function getUpdateFood(fid) {
    $.ajax({
        type: 'GET',
        url: '/food/getUpdateFood/' + fid,
        contentType:'application/json',
        success:function (data) {
            $('form')[0].reset();
            var food = data.data;
            console.log(food);
            $('#updateFId').val(food.fid);
            $('#updateFName').val(food.fname);
            $('#updateFPrice').val(food.price);
            $('#updateFStorage').val(food.storage);
            $('#updateFIntro').val(food.intro);
            $('#foodImg').attr('src',food.imgPath);
            $('#updateFKind').empty();
            for(var i in category){
                if(food.fkind == category[i].kindName) {
                    var opt=$('<option value='+category[i].cid+' selected>'+category[i].kindName+'</option>');
                }else {
                    var opt=$('<option value='+category[i].cid+'>'+category[i].kindName+'</option>');
                }
                $('#updateFKind').append(opt);
            }
        },
        error:function () {
            layer.alert("获取菜品所有类别失败");
        }
    })
}

function showImg(input) {
    file = input.files[0];
    var reader = new FileReader();
    // 图片读取成功回调函数
    reader.onload = function(e) {
        $('#updateImg').attr('src',e.target.result);
        console.log(e.target.result);
    }
    reader.readAsDataURL(file);
}

//更新菜品
function updateFood(fd) {
    $.ajax({
        url: '/food/updateFood',
        type:"post",
        data: fd,
        cache: false,
        processData: false,//不处理发送的数据
        contentType: false,//不设置请求头
        success:function (data) {
            if(data.data) {
                layer.alert("更新菜品成功");
                setTimeout(function(){location.href="../../../food/foodsIndex.html";}, 2000);
            }
        },
        error:function () {
            layer.alert("更新菜品失败");
        }
    })
}

//显示新图片地址输入框
function showUpdateImgDiv() {
    $('#updateImgDiv')[0].style.display="inline"
}

//显示上传的图片
function showImg() {
    var imgurl = $('#updateImg').val();
    $('#foodImg').attr('src',imgurl);
}


