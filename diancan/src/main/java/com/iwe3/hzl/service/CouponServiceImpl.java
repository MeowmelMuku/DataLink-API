package com.iwe3.hzl.service;

import com.iwe3.hzl.dao.CouponDao;
import com.iwe3.hzl.pojo.Coupon;
import com.iwe3.hzl.pojo.MyCoupon;
import com.iwe3.hzl.util.Result;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CouponServiceImpl implements CouponService {

    @Autowired
    private CouponDao couponDao;

    @Override
    public Result getAllCoupon() {
        Result result = new Result();
        //调用查询优惠券方法
        List<Coupon> coupons = couponDao.getAllCoupon();
        result.setData(coupons);
        return result;
    }

    //重写领取优惠券的方法
    @Override
    public Result receiveCoupon(String openid, int couid) {
        //构建Result对象
        Result res = new Result();
        try {
            //领取优惠券之前我需要去判断你领取的优惠券的情况
            //根据优惠券的id和openid去查询mycoupon表中领取的情况
            List<MyCoupon> myCoupons = couponDao.getMyCoupon(openid, couid);
            if (myCoupons.isEmpty()) {
                //没领取过
                //调用领取优惠券的方法
                couponDao.receiveCoupon(openid, couid);
                res.setMessage("领取成功");
            } else {
                //领取过
                //确定领取的哪种优惠券
                if (couid == 1) {
                    res.setMessage("领取已达上限");
                } else {
                    if (myCoupons.size() == 1) {
                        String statue = myCoupons.get(0).getStatus();
                        if (statue.equals("available")) {
                            //未使用
                            res.setMessage("已领取过，请先使用");
                        } else {
                            couponDao.receiveCoupon(openid, couid);
                            res.setMessage("领取成功");
                        }
                    } else {
                        res.setMessage("领取已达上限");
                    }
                }
            }
        } catch (Exception e) {
            System.out.println(e); //程序出现一次航之后打印输出具体的异常信息
            res.setMessage("领取失败");
        }
        //返回res
        return res;
    }

    @Override
    public Result getAvailableCoupon(String openid) {
        Result res = new Result();
        //根据openid查询到用户的所有可用优惠券信息
        List<MyCoupon> myCouponList = couponDao.getAvailableCoupon(openid);
        for (MyCoupon myCoupon : myCouponList) {
            Coupon c = couponDao.getCouponById(myCoupon.getCouid() + "");

            //封装到MyCoupon
            myCoupon.setCoupon(c);
        }
        System.out.println(myCouponList);
        //根据用户查询到的优惠券的ID查询优惠券的详细信息
        res.setData(myCouponList);
        return res;
    }
}
