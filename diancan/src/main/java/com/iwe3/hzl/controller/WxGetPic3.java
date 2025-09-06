package com.iwe3.hzl.controller;

import com.iwe3.hzl.dao.GetPic3Dao;
import com.iwe3.hzl.service.GetPic2Service;
import com.iwe3.hzl.service.GetPic3Service;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseBody;

@Controller
@RequestMapping("/wx")
public class WxGetPic3  {
    @Autowired
    private GetPic3Service getPic3Service;

    @RequestMapping("/getpic3")
    @ResponseBody
    public String getPic3(@RequestParam int pid) {  // 添加pid参数
        String picUrl = getPic3Service.getPic3(pid);  // 传入pid
        return picUrl;
    }
}