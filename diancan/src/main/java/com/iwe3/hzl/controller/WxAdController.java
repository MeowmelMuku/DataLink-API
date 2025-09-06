package com.iwe3.hzl.controller;

import com.iwe3.hzl.service.AdService;
import com.iwe3.hzl.util.Result;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseBody;

@Controller
@RequestMapping("/wx")
public class WxAdController {
    @Autowired
    private AdService adService;

    @RequestMapping("/getAllAd")
    @ResponseBody
    public Result getAllAd() {
        return adService.getAllAd();
    }

}
