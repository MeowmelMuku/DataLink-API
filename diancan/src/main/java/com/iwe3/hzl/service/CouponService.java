package com.iwe3.hzl.service;


import com.iwe3.hzl.util.Result;

public interface CouponService {
    Result getAllCoupon();

    Result receiveCoupon(String openid, int couid);

    Result getAvailableCoupon(String openid);
}
