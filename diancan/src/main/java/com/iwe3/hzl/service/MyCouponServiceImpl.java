package com.iwe3.hzl.service;

import com.iwe3.hzl.dao.CouponDao;
import com.iwe3.hzl.dao.MyCouponDao;
import com.iwe3.hzl.pojo.Coupon;
import com.iwe3.hzl.pojo.MyCoupon;
import com.iwe3.hzl.util.Result;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class MyCouponServiceImpl implements MyCouponService {
    @Autowired
    private MyCouponDao myCouponDao;

    @Autowired
    private CouponDao couponDao;

    @Override
    public Result getMyCoupon(String openid) {
        Result res = new Result();
        List<MyCoupon> coupon = myCouponDao.getMyCoupon(openid);
        List<MyCoupon> couponList = new ArrayList<>();

        for (MyCoupon myCoupon : coupon) {
            MyCoupon myCoupon1 = new MyCoupon();

            int couid = myCoupon.getCouid();
            Coupon coupon2 = couponDao.getCouponByCouid(couid);

            myCoupon1.setCouid(couid);
            myCoupon1.setCollTime(myCoupon.getCollTime());
            myCoupon1.setUseTime(myCoupon.getUseTime());
            myCoupon1.setOpenid(openid);
            myCoupon1.setStatus(myCoupon.getStatus());
            myCoupon1.setCoupon(coupon2);

            couponList.add(myCoupon1);
        }

        res.setData(couponList);
        return res;

    }
}