package com.iwe3.hzl.controller;

import com.iwe3.hzl.service.GetPic2Service;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseBody;

@Controller
@RequestMapping("/wx")
public class WxGetPic2 {
    @Autowired
    private GetPic2Service getPic2Service;

    @RequestMapping("/getpic2")
    @ResponseBody
    public String getPic2() {
        String picUrl = getPic2Service.getPic2();
        return picUrl;
    }
}