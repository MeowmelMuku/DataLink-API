package com.iwe3.hzl.controller;

import com.iwe3.hzl.service.CouponService;
import com.iwe3.hzl.util.Result;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseBody;

@Controller
@RequestMapping("/wx")
public class WxCouponController {

    @Autowired
    private CouponService couponService;

    @RequestMapping("/getAllCoupon")
    @ResponseBody
    public Result getAllCoupon() {
        return couponService.getAllCoupon();
    }

    //领取优惠券
    @RequestMapping("/receiveCoupon")
    @ResponseBody
    public Result receiveCoupon(String openid, int couid) {
        return couponService.receiveCoupon(openid, couid);
    }

    //获取用户优惠券
    @RequestMapping("/getAvailableCoupon")
    @ResponseBody
    public Result getAvailableCoupon(String openid) {
        return couponService.getAvailableCoupon(openid);
    }
}
