package com.iwe3.hzl.controller;

import com.iwe3.hzl.service.GetPicService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseBody;

@Controller
@RequestMapping("/wx")
public class WxGetPic {
    @Autowired
    private GetPicService getPicService;

    @RequestMapping("/getpic")
    @ResponseBody
    public String getPic() {
        String picUrl = getPicService.getPic();
        return picUrl;
    }
}