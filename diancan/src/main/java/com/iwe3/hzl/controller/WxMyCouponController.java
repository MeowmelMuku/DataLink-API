package com.iwe3.hzl.controller;

import com.iwe3.hzl.service.MyCouponService;
import com.iwe3.hzl.util.Result;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseBody;

@Controller
@RequestMapping("/wx")

public class WxMyCouponController {
    @Autowired
    private MyCouponService myCouponService;

    @RequestMapping("/getMyCoupon")
    @ResponseBody
    public Result getMyCoupon(String openid) {
        return myCouponService.getMyCoupon(openid);
    }
}