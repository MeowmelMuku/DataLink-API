layui.use(['layer'],function () {
    var layer = layui.layer;
});

layui.use('form', function(){
    var form = layui.form;

    //监听提交
    form.on('submit(formDemo)', function(data){
        var fd = new FormData();
        fd.append("fname", data.field["newFName"]);
        fd.append("imgPath", data.field["newFImgPath"]);
        fd.append("intro", data.field["newFIntro"]);
        fd.append("fkind", $('#newFKind option:selected').text());
        fd.append("price", data.field["newFPrice"]);
        fd.append("storage", data.field["newFStorage"]);

        newFood(fd);
        
        return false;
    });
});

$(function () {
    window.onload = getAllCategory();
});

var category = undefined;

//获取所有的菜品种类
function getAllCategory() {
    $.ajax({
        type: 'GET',
        url: '/food/allCategory',
        contentType:'application/json',
        success:function (data) {
            $('form')[0].reset();
            category = data.data;
            for(var i in category){
                var opt=$('<option value='+category[i].cid+'>'+category[i].kindName+'</option>');
                $('#newFKind').append(opt);
            }
            console.log(category);
        },
        error:function () {
            layer.alert("获取菜品所有类别失败");
        }
    })
}

function newFood(fd) {
    $.ajax({
        url: '/food/newFood',
        type:"put",
        data: fd,
        cache: false,
        processData: false,//不处理发送的数据
        contentType: false,//不设置请求头
        success:function (data) {
            if(data.data) {
                layer.alert("新增菜品成功");
                setTimeout(function(){location.href="../../../food/foodsIndex.html";}, 2000);
            }
        },
        error:function () {
            layer.alert("新增菜品失败");
        }
    })
}

//显示上传的图片
function showImg() {
    var imgurl = $('#newFImgPath').val();
    $('#newFoodImg').attr('src',imgurl);
}
